pipeline {
    agent any

    parameters {
        string(name: 'APP_NAME', defaultValue: 'node-app')

        choice(
            name: 'ENVIRONMENT',
            choices: ['development', 'staging', 'production']
        )

        booleanParam(
            name: 'RUN_TESTS',
            defaultValue: true
        )
    }

    stages {
        stage('Information') {
            steps {
                echo "Application: ${params.APP_NAME}"
                echo "Environment: ${params.ENVIRONMENT}"
                echo "Run Tests: ${params.RUN_TESTS}"
            }
        }
    }
}