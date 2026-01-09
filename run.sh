#!/bin/bash

run_test() {
  local file=$1
  local runtime=$2
  local log="${file%.*}-${runtime}.log"

  echo "Running $runtime $file..."
  /usr/bin/time -l -o "$log" $runtime $file >> "$log" 2>&1
  echo "Saved log to $log"
}

# CPU
run_test cpu.ts node
run_test cpu.ts bun

# IO
run_test io.ts node
run_test io.ts bun

# JSON
run_test json.ts node
run_test json.ts bun
