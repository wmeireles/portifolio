# Escreve em base64 o HTML copiado (área de transferência do Windows).
# Lê os bytes originais para não estragar os acentos.
Add-Type -Namespace Win32 -Name Clip -MemberDefinition @'
[DllImport("user32.dll")] public static extern bool OpenClipboard(IntPtr owner);
[DllImport("user32.dll")] public static extern bool CloseClipboard();
[DllImport("user32.dll", CharSet = CharSet.Unicode)] public static extern uint RegisterClipboardFormat(string name);
[DllImport("user32.dll")] public static extern IntPtr GetClipboardData(uint format);
[DllImport("kernel32.dll")] public static extern IntPtr GlobalLock(IntPtr handle);
[DllImport("kernel32.dll")] public static extern bool GlobalUnlock(IntPtr handle);
[DllImport("kernel32.dll")] public static extern UIntPtr GlobalSize(IntPtr handle);
'@

$format = [Win32.Clip]::RegisterClipboardFormat('HTML Format')
if (-not [Win32.Clip]::OpenClipboard([IntPtr]::Zero)) { exit 1 }
try {
  $handle = [Win32.Clip]::GetClipboardData($format)
  if ($handle -eq [IntPtr]::Zero) { exit 0 }
  $pointer = [Win32.Clip]::GlobalLock($handle)
  $bytes = New-Object byte[] ([int][Win32.Clip]::GlobalSize($handle).ToUInt64())
  [Runtime.InteropServices.Marshal]::Copy($pointer, $bytes, 0, $bytes.Length)
  [void][Win32.Clip]::GlobalUnlock($handle)
  [Convert]::ToBase64String($bytes)
} finally {
  [void][Win32.Clip]::CloseClipboard()
}
