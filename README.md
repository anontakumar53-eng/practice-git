# GitPlayground

A small beginner-friendly webpage for practising Git commands.

## Project files

- `index.html` — page structure
- `style.css` — page styling
- `script.js` — counter and dark-mode interactions
- `README.md` — project documentation

## Run the project

1. Download or clone this project.
2. Open the project folder.
3. Open `index.html` in your browser.

No additional packages are required.

## Git practice

Try these commands in the project directory:

```bash
# Initialize a Git repository
git init

# Check the current state
git status

# Stage all project files
git add .

# Create your first commit
git commit -m "Initial project setup"

# View commit history
git log --oneline

# See changes after editing a file
git diff

# Create and switch to a feature branch
git switch -c improve-design

# Stage and commit your changes
git add .
git commit -m "Improve page design"

# Switch back to main and merge the feature branch
git switch main
git merge improve-design
```

## Suggested experiments

1. Change the page heading in `index.html`.
2. Change the background or button styles in `style.css`.
3. Add a decrement button in `index.html` and implement it in `script.js`.
4. Check `git status` and `git diff` after each change.
5. Stage only one file with `git add filename`.
6. Create a branch, make a change, and merge it.
7. Connect a GitHub repository and practise `git push` and `git pull`.

## Learning goal

Understand the Git workflow:

**Working directory → Staging area → Local repository → Remote repository**
