#!/bin/bash

# Check if gh is installed
if ! command -v gh &> /dev/null; then
    echo "GitHub CLI (gh) could not be found. Please install it first."
    exit 1
fi

# Check if git is installed
if ! command -v git &> /dev/null; then
    echo "Git could not be found. Please install it first."
    exit 1
fi

# Get the current directory name as the repo name
CURRENT_DIR=$(basename "$PWD")
REPO_NAME=$CURRENT_DIR

read -p "İnitial commit yaz: " REPO_DESC

# Initialize git if not already initialized
if [ ! -d .git ]; then
    git init
fi

# Add all files including hidden ones
git add -A

# Commit the files
git commit -m "$REPO_DESC"

# Add the remote origin
git remote add origin "https://github.com/pierringshot/$REPO_NAME.git"

# Push the files to GitHub
git push -u origin master

# Create a post-commit hook for automatic synchronization
HOOK_FILE=".git/hooks/post-commit"
echo '#!/bin/bash' > "$HOOK_FILE"
echo 'git push origin master' >> "$HOOK_FILE"
chmod +x "$HOOK_FILE"

echo "Repository '$REPO_NAME' created and set up for automatic synchronization."
