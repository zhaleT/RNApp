const fs = require('fs');
const path = require('path');

const autolinkingPath = path.join(__dirname, 'android/app/build/generated/autolinking/src/main/jni/Android-autolinking.cmake');

function fixAutolinking() {
    if (fs.existsSync(autolinkingPath)) {
        let content = fs.readFileSync(autolinkingPath, 'utf8');

        // اگر قبلاً اصلاح شده، دوباره اصلاح نکن
        if (content.includes('if(EXISTS') && content.includes('IS_DIRECTORY')) {
            console.log('✅ Autolinking already fixed');
            return;
        }

        // اصلاح تمام add_subdirectory ها
        content = content.replace(
            /add_subdirectory\("([^"]+)"\s+([^)]+)\)/g,
            'if(EXISTS "$1" AND IS_DIRECTORY "$1")\n    add_subdirectory("$1" $2)\nendif()'
        );

        fs.writeFileSync(autolinkingPath, content);
        console.log('🔧 Fixed autolinking file');
    } else {
        console.log('⚠️  Autolinking file not found, will be fixed after first build');
    }
}

fixAutolinking();
