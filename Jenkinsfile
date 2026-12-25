// Runs on a Windows Jenkins with Node.js and Git installed,
// and Ghostfolio already running on http://localhost:3333
pipeline {
    agent any

    options {
        timestamps()
        disableConcurrentBuilds()          // the tests share one Ghostfolio user
        timeout(time: 30, unit: 'MINUTES')
    }

    triggers {
        pollSCM('H/5 * * * *')             // look for new commits about every 5 minutes
    }

    parameters {
        booleanParam(
            name: 'RUN_REGRESSION',
            defaultValue: false,
            description: 'Also run the other tests. TC_ACCOUNT_003 adds 1000 to the cash balance.'
        )
    }

    environment {
        CI = 'true'                        // switches on retries and 1 worker in playwright.config.ts
    }

    stages {
        stage('Install') {
            steps {
                bat 'if exist results rmdir /s /q results'
                bat 'npm ci'
                bat 'npx playwright install chromium'
            }
        }

        stage('Type check') {
            steps {
                bat 'npm run typecheck'
            }
        }

        stage('Check Ghostfolio is up') {
            steps {
                bat 'curl --fail --silent --show-error --retry 10 --retry-delay 3 --retry-connrefused http://localhost:3333/api/v1/health'
            }
        }

        stage('Smoke') {
            environment {
                GHOSTFOLIO_TOKEN = credentials('ghostfolio-token')
                PLAYWRIGHT_JUNIT_OUTPUT_NAME = 'results/smoke.xml'
            }
            steps {
                bat 'npx playwright test --grep "@smoke" --project=chromium --reporter=list,junit'
            }
            post {
                always {
                    archiveArtifacts artifacts: 'test-results/**/*.png', allowEmptyArchive: true
                }
            }
        }

        stage('Regression') {
            when {
                expression { params.RUN_REGRESSION }
            }
            environment {
                GHOSTFOLIO_TOKEN = credentials('ghostfolio-token')
                PLAYWRIGHT_JUNIT_OUTPUT_NAME = 'results/regression.xml'
            }
            steps {
                bat 'npx playwright test --grep-invert "@smoke" --project=chromium --reporter=list,junit'
            }
            post {
                always {
                    archiveArtifacts artifacts: 'test-results/**/*.png', allowEmptyArchive: true
                }
            }
        }
    }

    post {
        always {
            // The Playwright HTML report and traces are left out on purpose:
            // they record the text typed into fields, including the security token.
            junit testResults: 'results/*.xml', allowEmptyResults: true
        }
    }
}
