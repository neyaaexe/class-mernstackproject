$root = "D:\project mernstack"
$output = Join-Path $root "project-live.txt"

function Get-ProjectFiles {
    Get-ChildItem -Path $root -Recurse -File -ErrorAction SilentlyContinue |
    Where-Object {
        $_.FullName -notmatch '\\(node_modules|\.git|dist|build|\.vercel)\\' -and
        $_.Name -notlike '.env*' -and
        $_.Name -notin @('project-live.txt', 'project-watcher.ps1') -and
        $_.Name -notlike 'project-details*.txt' -and
        $_.Extension -notin @(
            '.png','.jpg','.jpeg','.gif','.ico',
            '.webp','.pdf','.zip','.lock','.pem','.key'
        )
    }
}

function Export-Project {
    $files = @(Get-ProjectFiles)

    $writer = [System.IO.StreamWriter]::new(
        $output, $false, [System.Text.UTF8Encoding]::new($true)
    )

    try {
        foreach ($file in $files) {
            $writer.WriteLine("`r`n========================================")
            $writer.WriteLine("FILE: $($file.FullName)")
            $writer.WriteLine("========================================")

            try {
                $writer.WriteLine([System.IO.File]::ReadAllText($file.FullName))
            }
            catch {
                $writer.WriteLine("Could not read this file.")
            }
        }
    }
    finally {
        $writer.Dispose()
    }

    Write-Host "Project snapshot updated: $(Get-Date -Format 'HH:mm:ss')" -ForegroundColor Green
}

$lastFingerprint = ""

Write-Host "Automatic project exporter is running!" -ForegroundColor Cyan

while ($true) {
    $files = @(Get-ProjectFiles)

    $fingerprint = (
        $files |
        Sort-Object FullName |
        ForEach-Object {
            "$($_.FullName)|$($_.Length)|$($_.LastWriteTimeUtc.Ticks)"
        }
    ) -join "`n"

    if ($fingerprint -ne $lastFingerprint) {
        Export-Project
        $lastFingerprint = $fingerprint
    }

    Start-Sleep -Seconds 2
}
