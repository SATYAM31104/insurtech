# 📤 GitHub Upload Guide

Follow these steps to upload your project to GitHub.

## Prerequisites

- Git installed on your computer
- GitHub account created
- Terminal/Command Prompt access

## Step-by-Step Instructions

### 1. Initialize Git Repository (if not already done)

```bash
cd /Users/satyamsatyam/Desktop/insurtech
git init
```

### 2. Check Git Status

```bash
git status
```

This shows which files will be tracked.

### 3. Add Files to Git

```bash
# Add all files (respects .gitignore)
git add .

# Or add specific files
git add app/ src/ requirements.txt package.json README.md
```

### 4. Create Initial Commit

```bash
git commit -m "Initial commit: InsurTech RAG Chatbot"
```

### 5. Create GitHub Repository

1. Go to https://github.com
2. Click the "+" icon in top right
3. Select "New repository"
4. Fill in details:
   - **Repository name**: `insurtech-rag-chatbot`
   - **Description**: "AI-powered document Q&A system using RAG"
   - **Visibility**: Choose Public or Private
   - **DO NOT** initialize with README (you already have one)
5. Click "Create repository"

### 6. Connect Local Repository to GitHub

GitHub will show you commands. Use these:

```bash
# Add remote repository
git remote add origin https://github.com/YOUR_USERNAME/insurtech-rag-chatbot.git

# Verify remote
git remote -v
```

### 7. Push to GitHub

```bash
# Push to main branch
git branch -M main
git push -u origin main
```

### 8. Verify Upload

1. Go to your GitHub repository URL
2. Refresh the page
3. You should see all your files!

## Important Notes

### Files NOT Uploaded (in .gitignore)

These files are excluded for security/size reasons:
- `.env` (contains API keys - NEVER upload this!)
- `venv/` (Python virtual environment)
- `node_modules/` (Node packages)
- `temp_uploads/` (user uploaded files)
- `vectorstore/` (large vector database files)
- `__pycache__/` (Python cache)

### What IS Uploaded

- All source code (`app/`, `src/`)
- Configuration files (`requirements.txt`, `package.json`)
- Documentation (`README.md`, `LICENSE`)
- `.env.example` (template for environment variables)
- `.gitignore` (tells git what to ignore)

## Updating Your Repository

After making changes:

```bash
# Check what changed
git status

# Add changes
git add .

# Commit with message
git commit -m "Description of changes"

# Push to GitHub
git push
```

## Common Issues

### Issue: "Permission denied"
**Solution**: Set up SSH keys or use personal access token
```bash
# Use HTTPS with token instead
git remote set-url origin https://YOUR_TOKEN@github.com/YOUR_USERNAME/insurtech-rag-chatbot.git
```

### Issue: ".env file uploaded by mistake"
**Solution**: Remove from git history
```bash
git rm --cached .env
git commit -m "Remove .env from tracking"
git push
```
Then change your API keys immediately!

### Issue: "Large files rejected"
**Solution**: Files over 100MB need Git LFS
```bash
git lfs install
git lfs track "*.faiss"
git add .gitattributes
git commit -m "Add Git LFS"
git push
```

## Security Checklist

Before pushing to GitHub:

- [ ] `.env` file is in `.gitignore`
- [ ] No API keys in code
- [ ] No passwords in code
- [ ] `.env.example` has placeholder values only
- [ ] Sensitive data is excluded

## Next Steps

After uploading:

1. **Add Topics**: On GitHub, add topics like `rag`, `langchain`, `fastapi`, `react`
2. **Add Description**: Edit repository description
3. **Enable Issues**: Allow others to report bugs
4. **Add Branch Protection**: Protect main branch from direct pushes
5. **Set up CI/CD**: Add GitHub Actions for automated testing

## Sharing Your Project

Your repository URL will be:
```
https://github.com/YOUR_USERNAME/insurtech-rag-chatbot
```

Share this link with others!

## Cloning Your Repository (for others)

Others can clone your project:
```bash
git clone https://github.com/YOUR_USERNAME/insurtech-rag-chatbot.git
cd insurtech-rag-chatbot
```

Then they follow the setup instructions in README.md.

---

Need help? Check GitHub's documentation: https://docs.github.com