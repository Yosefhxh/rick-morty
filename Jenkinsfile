pipeline {
    agent any
    tools {
        nodejs 'nodejs' // Verifica que en Jenkins -> Tools se llame exactamente 'nodejs'
    }
    environment {
        SONAR_TOKEN = credentials('sonar-token')
    }
    stages {
        stage('Clean and Install') {
            steps {
                sh 'rm -rf node_modules package-lock.json'
                sh 'npm install'
            }
        }
        stage('Security Audit') {
            steps {
                // El || true evita que el pipeline se detenga si hay vulnerabilidades
                sh 'npm audit --audit-level=moderate || true'
            }
        }
        stage('Run Tests with Coverage') {
            steps {
                script {
                    // Ejecuta pruebas y genera reporte junit.xml y carpeta coverage/
                    def exitCode = sh(script: 'npm run test', returnStatus: true)
                    if (exitCode != 0) {
                        currentBuild.result = 'UNSTABLE'
                    }
                }
            }
            post {
                always {
                    // Publica los resultados de las pruebas en la interfaz de Jenkins
                    junit 'junit.xml'
                }
            }
        }
        stage('SonarQube Analysis') {
            steps {
                withSonarQubeEnv('SonarQube') {
                    script {
                        def scannerHome = tool name: 'SonarQube Scanner', type: 'hudson.plugins.sonar.SonarRunnerInstallation'
                        sh "${scannerHome}/bin/sonar-scanner"
                    }
                }
            }
        }
        stage('Quality Gate') {
            steps {
                timeout(time: 1, unit: 'HOURS') {
                    waitForQualityGate abortPipeline: true
                }
            }
        }
        stage('Build Project') {
            steps {
                sh 'npm run build'
            }
        }
        stage('Archive Artifacts') {
            steps {
                // Guarda la carpeta 'dist' (el resultado del build) en Jenkins
                archiveArtifacts artifacts: 'dist/**', fingerprint: true
            }
        }
    }
    post {
    always {
        script {
            // Solo intenta leer el reporte si el archivo realmente existe
            if (fileExists('junit.xml')) {
                junit 'junit.xml'
            } else {
                echo "ADVERTENCIA: No se encontró junit.xml. Las pruebas pueden haber fallado antes de generar el reporte."
                }
            }
        }
    }
}