import {Container} from 'inversify';
import { AuthManager } from './auth/auth-manager';
import { ApiConfiguration, AppApi } from './api/app-api';
import { PlaygroundManager } from './playground/playground-manager';
import { useEffect, useState } from 'react';
import { AppConfig } from './config/app-config';
import { AssignmentsManager } from './assignments/assignments-manager';
import { ChallengesManager } from './challenges/challenges-manager';
import { SnackbarService } from '../services/snackbar/snackbar-service';
import { UserManager } from './user/user-manager';
import { EvaluationSkillsManager } from './evaluation-skills/evaluation-skills-manager';

function prepareConfig(container: Container) {
    const config = new AppConfig()
    config.setConfig(ApiConfiguration, {
        baseUrl: 'http://localhost:3000/api'
    })

    container.bind<AppConfig>(AppConfig).toConstantValue(config);
}

async function bootstrapServiceContainer(container: Container) {
    const authManager = container.get(AuthManager)
    authManager.restoreSession()
}

async function createServiceContainer(): Promise<Container> {
    const serviceContainer = new Container();

    prepareConfig(serviceContainer)
   
    serviceContainer.bind(AuthManager).toSelf().inSingletonScope();
    serviceContainer.bind(AppApi).toSelf().inSingletonScope();
    serviceContainer.bind(PlaygroundManager).toSelf().inSingletonScope();
    
    serviceContainer.bind(AssignmentsManager).toSelf().inSingletonScope();
    serviceContainer.bind(ChallengesManager).toSelf().inSingletonScope();
    serviceContainer.bind(EvaluationSkillsManager).toSelf().inSingletonScope();
    serviceContainer.bind(UserManager).toSelf().inSingletonScope();
    
    serviceContainer.bind(SnackbarService).toSelf().inSingletonScope();
    await bootstrapServiceContainer(serviceContainer)

    return serviceContainer
}

export function useServiceBootstrap() {
    const [container, setContainer] = useState<Container | null>(null)

    useEffect(() => {
        if (container) {
            return
        }

        createServiceContainer().then((container) => {
            setContainer(container)
        }).catch((e) => {
            console.error("Failed to create container")
            throw e
        })

    }, [])

    return container
}