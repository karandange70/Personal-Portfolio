pipeline {
    agent any

    stages {
        stage('Clone') {
            steps {
                git 'https://github.com/karandange70/Personal-Portfolio.git'
            }
        }

        stage('Build') {
            steps {
                echo "Portfolio website build step"
            }
        }

        stage('Deploy') {
            steps {
                bat 'echo Deploying website'
            }
        }
    }
}
