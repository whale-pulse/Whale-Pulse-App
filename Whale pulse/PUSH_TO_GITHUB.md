# 🚀 Pushing TrueStack to GitHub - Safe Instructions

## ⚠️ IMPORTANT: Keep BlackBox Private

TrueStack will be **PUBLIC** on GitHub. BlackBox must remain **PRIVATE**. Follow these steps carefully.

## Pre-Push Verification

### Step 1: Verify Clean Separation

Run these commands to ensure no BlackBox code is included:

```bash
cd BlackBox_Lite/TrueStack

# Check for any BlackBox references
grep -r "BlackBox" . --exclude-dir=node_modules
# Should return: No matches found

# Check for parent directory imports
grep -r "\.\./\.\./" . --exclude-dir=node_modules
# Should only show relative imports within TrueStack (like ../../types)
```

### Step 2: Initialize Git in TrueStack Directory ONLY

**CRITICAL**: Initialize git from within the TrueStack directory, NOT from parent:

```bash
# Navigate to TrueStack
cd BlackBox_Lite/TrueStack

# Verify you're in the right place
pwd
# Should show: .../BlackBox_Lite/TrueStack

# Initialize git (if not already done)
git init

# Verify .git folder is in TrueStack, not parent
ls -la .git
# Should exist in TrueStack directory
```

### Step 3: Check What Will Be Committed

```bash
# See what files will be added
git status

# Should ONLY show TrueStack files:
# - src/
# - contracts/
# - frontend/
# - docs/
# - package.json
# - etc.

# Should NOT show:
# - ../BlackBox_Lite/
# - ../../ (any parent directories)
```

### Step 4: Add Files Safely

```bash
# Add all TrueStack files
git add .

# Double-check what's staged
git status

# Review the file list - ensure no BlackBox files
git diff --cached --name-only
```

### Step 5: Create GitHub Repository

1. Go to GitHub and create a **NEW** repository named `true-stack`
2. **DO NOT** use the BlackBox repository
3. Copy the repository URL

### Step 6: Add Remote and Push

```bash
# Add the TrueStack GitHub repo as remote
git remote add origin https://github.com/yourusername/true-stack.git

# Verify remote
git remote -v
# Should show your true-stack repo, NOT BlackBox

# Create initial commit
git commit -m "Initial commit: TrueStack framework"

# Push to GitHub
git push -u origin main
```

## ✅ Final Verification

After pushing, verify on GitHub:

1. ✅ Repository only contains TrueStack files
2. ✅ No BlackBox references in any files
3. ✅ No parent directory structure visible
4. ✅ All imports are relative to TrueStack
5. ✅ README is TrueStack-specific

## 🛡️ Safety Measures Already in Place

- ✅ `.gitignore` excludes parent directories
- ✅ All imports are relative (no absolute paths to BlackBox)
- ✅ No BlackBox code references found
- ✅ Dependencies are Solana/TypeScript only
- ✅ Documentation is TrueStack-specific

## ⚠️ If Something Goes Wrong

If you accidentally commit BlackBox files:

```bash
# Remove from staging
git reset HEAD <file>

# Remove from commit history (if already pushed)
git filter-branch --force --index-filter \
  "git rm --cached --ignore-unmatch <file>" \
  --prune-empty --tag-name-filter cat -- --all

# Force push (be careful!)
git push origin --force --all
```

## 📋 Checklist Before Pushing

- [ ] Verified no BlackBox references in code
- [ ] Git initialized in TrueStack directory only
- [ ] `git status` shows only TrueStack files
- [ ] Remote points to TrueStack repo (not BlackBox)
- [ ] Reviewed all staged files
- [ ] README is TrueStack-specific
- [ ] No sensitive API keys in code
- [ ] `.env` is in `.gitignore`

---

**Remember**: When in doubt, check `git status` before committing!

