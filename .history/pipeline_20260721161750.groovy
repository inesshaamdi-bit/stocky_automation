pipeline {
    agent any

    environment {
        NODE_HOME = 'C:\\Program Files\\nodejs'
        PATH = "${NODE_HOME};${env.PATH}"
    }

    stages {
        stage('Verify Environment') {
            steps {
                bat 'node -v'
                bat 'npm -v'
                bat 'git --version'
            }
        }

        stage('Clean Json Report') {
            steps {
                bat '''
                if exist "*.json" del /S /Q "*.json"
                '''
            }
        }

        stage('Checkout Code') {
            steps {
                echo 'Checking out code from GitHub...'

                checkout([
                    $class: 'GitSCM',
                    branches: [[name: '*/main']],
                    userRemoteConfigs: [[
                        url: 'https://github.com/inesshaamdi-bit/stocky_automation.git',
                        credentialsId: 'GITACCESS'
                    ]]
                ])
            }
        }

        stage('Install Dependencies') {
            steps {
                echo 'Installing project dependencies...'
                bat 'npm install'
            }
        }

        stage('Create Reports Dir') {
            steps {
                bat '''
                if not exist "cypress\\reports\\json" mkdir "cypress\\reports\\json"
                if not exist "cypress\\reports\\html_reports" mkdir "cypress\\reports\\html_reports"
                '''
            }
        }

        stage('Run Cypress Tests') {
            steps {
                echo 'Running tests in headless mode...'
                bat 'npx cypress run --headless --browser chrome'
            }
        }
    }
}