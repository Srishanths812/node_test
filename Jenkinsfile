pipeline {
    agent any

    tools {
        nodejs 'Node22'
    }

    environment {
        APP_NAME = 'node-app'
    }

    options {
        timestamps()
        disableConcurrentBuilds()
    }

    stages {
        stage('Environment') {
            steps {
                sh '''
                    node --version
                    npm --version
                    git --version
                '''
            }
        }

        stage('Install Dependencies') {
            steps {
                sh 'npm ci'
            }
        }

        stage('Validate') {
            steps {
                sh 'node --check index.js'
            }
        }

        stage('Application Information') {
            steps {
                sh '''
                    echo "Application: $APP_NAME"
                    echo "Build: $BUILD_NUMBER"
                    git log -1 --oneline
                '''
            }
        }
    }

    post {
        success {
            echo 'CI pipeline successful'
        }

        failure {
            echo 'CI pipeline failed'
        }

        always {
            echo 'Pipeline execution completed'
        }
    }
}