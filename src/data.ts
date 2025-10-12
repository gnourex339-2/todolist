import {type Task,createTask} from "./Task"

export var tasksCollection :Task[]

tasksCollection = [
    createTask( "Installer VS Code, Bun et Git","done",new Date(Date.now()),new Date(Date.now())),
    createTask( "Apprendre TypeScript ","doing",new Date(Date.now()),new Date(Date.now())),
    createTask( "Apprendre React ","doing",new Date(Date.now()),new Date(Date.now())),
    createTask( "Réaliser mon TD","doing",new Date(Date.now()),new Date(Date.now())),
    createTask( "Penser à saisir prénom et mon nom dans le fichier README.md","to do",new Date(Date.now()),new Date(Date.now()))
]