pipeline {
    agent any

    triggers {
        pollSCM('H * * * *')
    }

    tools {
        nodejs 'Node22'
    }

    stages {
        stage('Install') {
            steps {
                sh 'npm ci'
            }
        }

        stage('Validate') {
            steps {
                sh 'node --check index.js'
            }
        }
    }
}