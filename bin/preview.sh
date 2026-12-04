#!/bin/zsh
# Local preview of the website at http://localhost:4000 with automatic rebuilds on file changes.
# Usage: bin/preview.sh   (stop with Ctrl+C)
cd "$(dirname "$0")/.."
export LANG=en_US.UTF-8 LC_ALL=en_US.UTF-8
unset GEM_HOME GEM_PATH
# The JS minifier uses macOS's built-in JavaScript engine (the Homebrew Node.js install is broken)
export EXECJS_RUNTIME=JavaScriptCore
export PATH=/opt/homebrew/opt/ruby@3.3/bin:$PATH
export PATH=$(ruby -e 'print Gem.user_dir')/bin:$PATH
CFG=_config.yml,_config_preview.yml
bundle _2.5.23_ exec jekyll build --config $CFG -d _site || exit 1
rsync -a --ignore-existing assets/js/ _site/assets/js/
python3 -m http.server 4000 --directory _site &
SERVER=$!
trap "kill $SERVER" EXIT
bundle _2.5.23_ exec jekyll build --config $CFG -d _site --watch --incremental
