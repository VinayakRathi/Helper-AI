try {
    "Starting build script..." | Out-File -FilePath 'c:\Users\vinay\Desktop\Helper\worknear-backend\mvn_build_result.txt' -Encoding utf8
    Set-Location 'c:\Users\vinay\Desktop\Helper\worknear-backend'
    $mvnPath = (Get-Command mvn -ErrorAction SilentlyContinue).Source
    "Maven path found: $mvnPath" | Out-File -FilePath 'c:\Users\vinay\Desktop\Helper\worknear-backend\mvn_build_result.txt' -Append -Encoding utf8
    & mvn clean install 2>&1 | Out-File -FilePath 'c:\Users\vinay\Desktop\Helper\worknear-backend\mvn_build_result.txt' -Append -Encoding utf8
} catch {
    $_ | Out-File -FilePath 'c:\Users\vinay\Desktop\Helper\worknear-backend\mvn_build_result.txt' -Append -Encoding utf8
}
