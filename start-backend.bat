                                            @echo off
echo ========================================
echo   Gromuse Backend Server
echo   Starting Spring Boot Application...
echo ========================================
echo.

REM Check if Java is installed
java -version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Java is not installed or not in PATH
    echo Please install Java 21 and set JAVA_HOME
    pause
    exit /b 1
)

echo Java version:
java -version
echo.

echo Starting Spring Boot on port 8080...
echo.

REM Start the application
call mvnw.cmd spring-boot:run

pause
