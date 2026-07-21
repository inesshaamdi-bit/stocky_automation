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
        bat 'del /S /Q *.json'
    }
}

    }


}