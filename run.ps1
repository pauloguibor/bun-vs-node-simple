function Run-Test {
    param(
        [string]$file,
        [string]$runtime
    )

    $log = "$($file.Split('.')[0])-$runtime.log"

    Write-Host "Running $runtime $file ..."

    $proc = Start-Process $runtime -ArgumentList $file -PassThru -RedirectStandardOutput temp.out -RedirectStandardError temp.err

    $proc.WaitForExit()

    $memoryMB = [math]::Round(($proc.PeakWorkingSet64 / 1MB), 2)

    $time = Measure-Command { & $runtime $file > $null }

    Add-Content $log "========================="
    Add-Content $log "Runtime: $runtime"
    Add-Content $log "File: $file"
    Add-Content $log "Execution Time: $($time.TotalMilliseconds) ms"
    Add-Content $log "Peak Memory: $memoryMB MB"
    Add-Content $log "`n--- Script Output ---"
    Get-Content temp.out | Add-Content $log
    Add-Content $log "`n--- Errors ---"
    Get-Content temp.err | Add-Content $log

    Remove-Item temp.out, temp.err
    Write-Host "Saved log to $log"
}

# CPU
Run-Test -file "cpu.ts" -runtime "node"
Run-Test -file "cpu.ts" -runtime "bun"

# IO
Run-Test -file "io.ts" -runtime "node"
Run-Test -file "io.ts" -runtime "bun"

# JSON
Run-Test -file "json.ts" -runtime "node"
Run-Test -file "json.ts" -runtime "bun"
