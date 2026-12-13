set -e
S=$(cd "$(dirname "$0")" && pwd); cd ~/chambai; A=app/src/main/assets
cp $S/App.jsx kumo-ui/src/
cp $S/index.html $A/index.html
git rm -f --ignore-unmatch $A/old.html $A/exam.js $A/grade.js $A/sync.js $A/xoa.js $A/style.css $A/xlsx.full.min.js $A/jspdf.umd.min.js
sed -i '/continue-on-error: true/d; s/ (loi o buoc nay khong chan APK)//' .github/workflows/build.yml
git add -A; git status --short | head -20
git commit -m "Bo giao dien cu, chi dung Kumo"; git push
