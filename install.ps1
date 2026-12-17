# Console Home - one-line installer for Windows
#
#   irm https://raw.githubusercontent.com/ZZxx1923/new/main/install.ps1 | iex
#
# 1. Installs Millennium (the official installer from github.com/SteamClientHomebrew) if it is missing
# 2. Downloads the latest Console Home and puts it in Steam's themes folder
# 3. Switches the theme on in Millennium and starts Steam
#
# Later versions arrive by themselves from the theme's settings (Updates).
& {
    $ErrorActionPreference = 'Stop'
    $ProgressPreference = 'SilentlyContinue'
    try { [Net.ServicePointManager]::SecurityProtocol = [Net.ServicePointManager]::SecurityProtocol -bor [Net.SecurityProtocolType]::Tls12 } catch {}

    $Feed          = 'https://raw.githubusercontent.com/ZZxx1923/new/main/update/'
    $MillenniumUrl = 'https://github.com/SteamClientHomebrew/Installer/releases/latest/download/MillenniumInstaller-Windows.exe'
    $ThemeName     = 'Console Home'
    $NoSteam       = [bool]$env:CH_NOSTEAM          # for testing: do not close or start Steam

    function Say($t, $c = 'Gray') { Write-Host $t -ForegroundColor $c }

    Say ''
    Say '  Console Home installer' 'Cyan'
    Say ''

    # ---- Steam ----
    $SteamPath = $env:CH_STEAM
    if (-not $SteamPath) { try { $SteamPath = (Get-ItemProperty 'HKCU:\Software\Valve\Steam' -ErrorAction Stop).SteamPath } catch {} }
    if (-not $SteamPath -or -not (Test-Path $SteamPath)) {
        Say 'Steam was not found on this PC. Install Steam first: https://store.steampowered.com/about/' 'Red'
        return
    }
    $SteamPath = $SteamPath -replace '/', '\'
    $SteamExe = Join-Path $SteamPath 'steam.exe'

    function Stop-Steam {
        if ($NoSteam) { return }
        if (-not (Get-Process steam -ErrorAction SilentlyContinue)) { return }
        Say 'Closing Steam...'
        Start-Process $SteamExe '-shutdown'
        for ($i = 0; $i -lt 60 -and (Get-Process steam -ErrorAction SilentlyContinue); $i++) { Start-Sleep 1 }
        Get-Process steam -ErrorAction SilentlyContinue | Stop-Process -Force
        Start-Sleep 2
    }
    function Test-Millennium {
        (Test-Path (Join-Path $SteamPath 'wsock32.dll')) -or (Test-Path (Join-Path $SteamPath 'dwmapi.dll'))
    }

    # ---- 1. Millennium ----
    if (Test-Millennium) {
        Say 'Millennium is already installed.' 'Green'
    } else {
        Say 'Millennium is not installed. Downloading the official installer...' 'Cyan'
        $mi = Join-Path $env:TEMP 'MillenniumInstaller-Windows.exe'
        Invoke-WebRequest $MillenniumUrl -OutFile $mi -UseBasicParsing
        Stop-Steam
        Say ''
        Say '  >> In the Millennium window: press Install, wait until it finishes, then close the window.' 'Yellow'
        Say ''
        Start-Process $mi -Wait
        Stop-Steam   # in case the installer started Steam
        if (-not (Test-Millennium)) {
            Say 'Millennium was not installed. Run this command again and press Install in its window.' 'Red'
            return
        }
        Say 'Millennium is installed.' 'Green'
    }

    # ---- 2. Console Home (always the latest version) ----
    Say 'Downloading Console Home...' 'Cyan'
    $feedText = (Invoke-WebRequest ($Feed + 'update.json?t=' + [DateTime]::UtcNow.Ticks) -UseBasicParsing).Content
    if ($feedText -is [byte[]]) { $feedText = [Text.Encoding]::UTF8.GetString($feedText) }
    $m = ($feedText | ConvertFrom-Json).manifest | ConvertFrom-Json
    $zip = Join-Path $env:TEMP 'ConsoleHome.zip'
    $tmp = Join-Path $env:TEMP 'ConsoleHome'
    $zipUrl = if ($m.zip -match '^https?://') { $m.zip } else { $Feed + $m.version + '/' + $m.zip }
    Invoke-WebRequest $zipUrl -OutFile $zip -UseBasicParsing
    if (Test-Path $tmp) { Remove-Item $tmp -Recurse -Force }
    Expand-Archive $zip $tmp -Force
    $src = Join-Path $tmp $ThemeName
    if (-not (Test-Path (Join-Path $src 'skin.json'))) { Say 'The download looks broken. Run the command again.' 'Red'; return }

    Stop-Steam
    $themes = Join-Path $SteamPath 'millennium\themes'
    New-Item -ItemType Directory -Force $themes | Out-Null
    $dst = Join-Path $themes $ThemeName
    if (Test-Path $dst) { Remove-Item $dst -Recurse -Force }
    Copy-Item $src $themes -Recurse -Force
    Say ('Console Home ' + $m.version + ' is in Steam''s themes folder.') 'Green'

    # ---- 3. Switch it on ----
    $cfg = Join-Path $SteamPath 'millennium\config\config.json'
    if (-not (Test-Path $cfg) -and -not $NoSteam) {
        # a fresh Millennium writes its settings the first time Steam runs
        Say 'Starting Steam once so Millennium can set itself up...' 'Cyan'
        Start-Process $SteamExe
        for ($i = 0; $i -lt 150 -and -not (Test-Path $cfg); $i++) { Start-Sleep 1 }
        Start-Sleep 8
        Stop-Steam
    }
    $on = $false
    if (Test-Path $cfg) {
        try {
            $j = [IO.File]::ReadAllText($cfg)
            $j2 = $j -replace '("activeTheme"\s*:\s*)"[^"]*"', ('$1"' + $ThemeName + '"') `
                     -replace '("allowedScripts"\s*:\s*)false', '$1true' `
                     -replace '("allowedStyles"\s*:\s*)false', '$1true'
            if ($j2 -notmatch '"activeTheme"\s*:\s*"Console Home"') {
                # no such keys yet: add them properly
                $o = $j | ConvertFrom-Json
                if (-not $o.themes) { $o | Add-Member -NotePropertyName themes -NotePropertyValue ([pscustomobject]@{}) }
                foreach ($kv in @(@('activeTheme', $ThemeName), @('allowedScripts', $true), @('allowedStyles', $true))) {
                    if ($o.themes.PSObject.Properties[$kv[0]]) { $o.themes.($kv[0]) = $kv[1] }
                    else { $o.themes | Add-Member -NotePropertyName $kv[0] -NotePropertyValue $kv[1] }
                }
                $j2 = $o | ConvertTo-Json -Depth 100
            }
            if ($j2 -ne $j) {
                Copy-Item $cfg ($cfg + '.before-console-home') -Force
                [IO.File]::WriteAllText($cfg, $j2, (New-Object Text.UTF8Encoding $false))
            }
            $on = $true
            Say 'Console Home is switched on.' 'Green'
        } catch { $on = $false }
    }
    if (-not $on) { Say 'Pick it yourself: Steam > Millennium > Themes > Console Home.' 'Yellow' }

    if (-not $NoSteam) { Say 'Starting Steam...'; Start-Process $SteamExe }
    Say ''
    Say '  Done! New versions come by themselves: theme settings > Updates.' 'Green'
    Say ''
}
