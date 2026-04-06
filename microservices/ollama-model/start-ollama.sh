#!/bin/bash

# --------------------------
# Script start-ollama.sh
# --------------------------

# Modèle à charger (modifiable via variable d'environnement)
MODEL="${MODEL_TO_LOAD:-phi3:mini}"

# Pull le modèle seulement s'il n'est pas déjà installé
if ! ollama list | grep -q "$MODEL"; then
    echo "Pulling $MODEL..."
    ollama pull "$MODEL"
else
    echo "$MODEL already present, skipping pull."
fi

# Démarrage d'Ollama en arrière-plan
echo "Starting Ollama server..."
ollama serve &
OLLAMA_PID=$!

# Attente que le serveur soit prêt (recherche active via /api/tags)
echo "Waiting for Ollama to be ready..."
until curl -s -f http://localhost:11434/api/tags > /dev/null 2>&1; do
    sleep 1
done

echo "Ollama is ready. Loaded model: $MODEL"

# Attend la fin du serveur Ollama
wait $OLLAMA_PID

