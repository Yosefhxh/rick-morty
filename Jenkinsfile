pipeline {
    agent any
    tools {
        nodejs 'nodejs' 
    }
    environment {
        SONAR_TOKEN = credentials('sonar-token') 
    }
    stages {
        stage('Install Dependencies') {
            steps {
                sh 'npm install'
            }
        }
      stage('SonarQube Analysis') {
        steps {
        withSonarQubeEnv('SonarQube') {
            script {
                def scannerHome = tool name: 'sonar-scanner', type: 'hudson.plugins.sonar.SonarRunnerInstallation'
                sh "${scannerHome}/bin/sonar-scanner"
                    }
                }
            }
        }
    }
}