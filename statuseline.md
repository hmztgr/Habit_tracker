  -e "\033[36mSonnet 4\033[0m | \033[33m$(basename "$PWD")\033[0m | $(git branch --show-current 2>/dev/null || echo 'no git') | Session: $(date '+%H:%M') | Context: ${CLAUDE_CONTEXT_USAGE:-~8k/200k}" 

  while it should look like this 

 Sonnet 4 | no git | Session: 10:32pm

 if cant show session start time what are the available options related to sessions?