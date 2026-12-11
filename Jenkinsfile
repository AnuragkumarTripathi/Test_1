pipeline {
  agent any

  environment {
    IMAGE = "anurag606/kub-first-app"
  }

  stages {
    stage('Checkout') {
      steps { checkout scm }
    }

    stage('Build image') {
      steps { sh 'docker build -t $IMAGE:$BUILD_NUMBER .' }
    }

    stage('Push image') {
      steps {
        withCredentials([usernamePassword(credentialsId: 'first_deployment',
                         usernameVariable: 'DH_USER',
                         passwordVariable: 'DH_PASS')]) {
          sh 'echo $DH_PASS | docker login -u $DH_USER --password-stdin'
          sh 'docker push $IMAGE:$BUILD_NUMBER'
        }
      }
    }

    stage('Deploy') {
      steps {
        sh '''
          sed -i "s/IMAGE_TAG/$BUILD_NUMBER/" deployment.yaml
          kubectl apply -f deployment.yaml
          kubectl apply -f service.yaml
          kubectl rollout status deployment/my-app --timeout=120s
        '''
      }
    }
  }
}
