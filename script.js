(() => {
  "use strict";

  // ======================= DATABASE =======================
  // Each snippet: language, filename, difficulty (easy/medium/hard),
  // code (raw), and hint explaining the identifying syntax.
  const SNIPPETS = [
    // ---------- EASY ----------
    {
      language: "Python",
      filename: "hello.py",
      difficulty: "easy",
      code: `def greet(name):
    # A simple greeting
    message = f"Hello, {name}!"
    print(message)

if __name__ == "__main__":
    greet("World")`,
      hint: "Indentation-based blocks, `def` for functions, and the `print()` function are giveaways."
    },
    {
      language: "JavaScript",
      filename: "app.js",
      difficulty: "easy",
      code: `function greet(name) {
  // A simple greeting
  const message = \`Hello, \${name}!\`;
  console.log(message);
}

greet("World");`,
      hint: "Curly braces for blocks, `const`/`let`, backticks for template strings, and `console.log`."
    },
    {
      language: "HTML",
      filename: "index.html",
      difficulty: "easy",
      code: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>My Page</title>
</head>
<body>
  <h1>Welcome</h1>
  <p>This is a test page.</p>
</body>
</html>`,
      hint: "Angle-bracket tags like <html>, <head>, and <body> make this markup, not a programming language."
    },
    {
      language: "CSS",
      filename: "style.css",
      difficulty: "easy",
      code: `body {
  margin: 0;
  font-family: Arial, sans-serif;
  background-color: #f5f5f5;
}

.button {
  color: white;
  padding: 10px 20px;
  border-radius: 4px;
}`,
      hint: "Selectors followed by `property: value;` pairs — this is styling, not logic."
    },
    {
      language: "SQL",
      filename: "query.sql",
      difficulty: "easy",
      code: `SELECT u.name, COUNT(o.id) AS orders
FROM users u
LEFT JOIN orders o ON u.id = o.user_id
WHERE u.active = 1
GROUP BY u.name
ORDER BY orders DESC;`,
      hint: "Capitalized `SELECT`/`FROM`/`JOIN`/`WHERE` clauses for querying a database."
    },
    {
      language: "Bash",
      filename: "script.sh",
      difficulty: "easy",
      code: `#!/bin/bash
# List all running processes
for pid in $(ps -e | awk '{print $1}'); do
  echo "PID: $pid"
done
echo "Done!"`,
      hint: "The `#!` shebang line and shell commands like `echo`, `ps`, and `$()` variables."
    },
    {
      language: "Java",
      filename: "Hello.java",
      difficulty: "easy",
      code: `public class Hello {
    public static void main(String[] args) {
        // Prints to standard output
        System.out.println("Hello, World!");
    }
}`,
      hint: "`public class` wrapping everything, `public static void main`, and `System.out.println`."
    },
    {
      language: "C",
      filename: "hello.c",
      difficulty: "easy",
      code: `#include <stdio.h>

int main(void) {
    // Prints to standard output
    printf("Hello, World!\\n");
    return 0;
}`,
      hint: "`#include` preprocessor directive, `printf` with format specifiers, and a `return` statement."
    },

    // ---------- MEDIUM ----------
    {
      language: "C++",
      filename: "hello.cpp",
      difficulty: "medium",
      code: `#include <iostream>
#include <vector>

int main() {
    std::vector<int> nums = {1, 2, 3};
    for (int n : nums) {
        std::cout << n << std::endl;
    }
    return 0;
}`,
      hint: "`#include` with `<iostream>`, `std::` namespace prefixes, and range-based `for` loops."
    },
    {
      language: "C#",
      filename: "Program.cs",
      difficulty: "medium",
      code: `using System;
using System.Collections.Generic;

class Program {
    static void Main() {
        var nums = new List<int> { 1, 2, 3 };
        foreach (var n in nums) {
            Console.WriteLine(n);
        }
    }
}`,
      hint: "`using System;`, PascalCase `Main`, `var` keyword, and `Console.WriteLine`."
    },
    {
      language: "Ruby",
      filename: "greet.rb",
      difficulty: "medium",
      code: `def greet(name)
  # A simple greeting
  message = "Hello, #{name}!"
  puts message
end

greet("World")`,
      hint: "`def`/`end` blocks (no braces), `puts`, and string interpolation with `#{}`."
    },
    {
      language: "PHP",
      filename: "index.php",
      difficulty: "medium",
      code: `<?php
function greet($name) {
    // A simple greeting
    $message = "Hello, " . $name . "!";
    echo $message;
}

greet("World");
?>`,
      hint: "The `<?php` opening tag and `$` prefixed variable names."
    },
    {
      language: "Go",
      filename: "main.go",
      difficulty: "medium",
      code: `package main

import "fmt"

func main() {
	// A simple greeting
	message := fmt.Sprintf("Hello, %s!", "World")
	fmt.Println(message)
}`,
      hint: "`package main`, `func main()`, and `:=` short variable declarations."
    },
    {
      language: "Rust",
      filename: "main.rs",
      difficulty: "medium",
      code: `fn main() {
    // A simple greeting
    let message = format!("Hello, {}!", "World");
    println!("{}", message);
}`,
      hint: "`fn main()`, `let` bindings, and the `println!` macro with `!`."
    },
    {
      language: "Swift",
      filename: "main.swift",
      difficulty: "medium",
      code: `func greet(_ name: String) {
    // A simple greeting
    let message = "Hello, \\(name)!"
    print(message)
}

greet("World")`,
      hint: "Typed parameters (`name: String`), `let` constants, and `print` — Swift style."
    },
    {
      language: "TypeScript",
      filename: "app.ts",
      difficulty: "medium",
      code: `function greet(name: string): string {
  // A simple greeting
  const message: string = \`Hello, \${name}!\`;
  return message;
}

console.log(greet("World"));`,
      hint: "Looks like JavaScript but has type annotations like `name: string`."
    },
    {
      language: "SQL",
      filename: "report.sql",
      difficulty: "medium",
      code: `WITH monthly AS (
  SELECT
    date_trunc('month', created_at) AS month,
    COUNT(*) AS total
  FROM sales
  GROUP BY 1
)
SELECT month, total
FROM monthly
WHERE total > 100;`,
      hint: "Capitalized query clauses plus a Common Table Expression with `WITH`."
    },
    {
      language: "PHP",
      filename: "loop.php",
      difficulty: "medium",
      code: `<?php
$fruits = ["apple", "banana", "cherry"];
foreach ($fruits as $fruit) {
    echo $fruit . "\\n";
}
?>`,
      hint: "`<?php` tag, `$` variables, and the `foreach ($x as $y)` syntax."
    },

    // ---------- HARD ----------
    {
      language: "Kotlin",
      filename: "Main.kt",
      difficulty: "hard",
      code: `fun main() {
    // A simple greeting
    val message = "Hello, ${"$"}name!"
    println(message)
}

fun greet(name: String) {
    println("Hi, ${"$"}name")
}`,
      hint: "`fun` keyword, `val` immutables, and no semicolons — distinct from Java."
    },
    {
      language: "Lua",
      filename: "greet.lua",
      difficulty: "hard",
      code: `-- A simple greeting
local function greet(name)
    local message = "Hello, " .. name .. "!"
    print(message)
end

greet("World")`,
      hint: "`local` keyword, `..` string concatenation, and `--` comments."
    },
    {
      language: "R",
      filename: "greet.R",
      difficulty: "hard",
      code: `# A simple greeting
greet <- function(name) {
  message <- paste("Hello,", name, "!")
  print(message)
}

greet("World")

x <- c(1, 2, 3)
mean_x <- mean(x)`,
      hint: "`<-` assignment operator and the `c()` and `mean()` vector functions."
    },
    {
      language: "Perl",
      filename: "greet.pl",
      difficulty: "hard",
      code: `#!/usr/bin/perl
use strict;
use warnings;

# A simple greeting
sub greet {
    my ($name) = @_;
    my $message = "Hello, $name!";
    print "$message\n";
}

greet("World");`,
      hint: "`use strict;`/`use warnings;`, `my` declarations, and `@_` for args."
    },
    {
      language: "Dart",
      filename: "main.dart",
      difficulty: "hard",
      code: `void main() {
  // A simple greeting
  String name = "World";
  String message = "Hello, ${name}!";
  print(message);
}`,
      hint: "`void main()` and string interpolation with `${}` — Dart's signature style."
    },
    {
      language: "CoffeeScript",
      filename: "greet.coffee",
      difficulty: "hard",
      code: `# A simple greeting
greet = (name) ->
  message = "Hello, #{name}!"
  console.log message

greet "World"`,
      hint: "Whitespace-significant `->` functions and `#{}` interpolation, JavaScript underneath."
    },
    {
      language: "Julia",
      filename: "greet.jl",
      difficulty: "hard",
      code: `# A simple greeting
function greet(name)
    message = "Hello, $name!"
    println(message)
end

greet("World")
x = [1, 2, 3]
sum_x = sum(x)`,
      hint: "`function`/`end`, `$` string interpolation, and array literal `[1, 2, 3]`."
    },
    {
      language: "Erlang",
      filename: "greet.erl",
      difficulty: "hard",
      code: `-module(greet).
-export([greet/1]).

% A simple greeting
greet(Name) ->
    Message = io_lib:format("Hello, ~s!", [Name]),
    io:format("~s~n", [Message]).`,
      hint: "`-module` attributes, single/double-quoted atoms, and `~s` format tokens."
    },

    // ---------- TRICKY: look-alike pairs ----------
    {
      language: "Python",
      filename: "data.py",
      difficulty: "hard",
      code: `import json

def load(path):
    with open(path, "r") as f:
        data = json.load(f)
    return {k: v for k, v in data.items() if v is not None}`,
      hint: "`with open(...)` and dictionary comprehension — but no `def`/`end` braces. Classic Python."
    },
    {
      language: "Ruby",
      filename: "data.rb",
      difficulty: "hard",
      code: `require 'json'

def load(path)
  data = JSON.parse(File.read(path))
  data.select { |k, v| !v.nil? }
end`,
      hint: "`end`-closed methods, `{ |k, v| ... }` block pipes, and `!v.nil?`. That's Ruby, not Python."
    },
    {
      language: "Lua",
      filename: "data.lua",
      difficulty: "hard",
      code: `local json = require "json"

local function load(path)
    local f = io.open(path, "r")
    local data = json.decode(f:read("*a"))
    f:close()
    return data
end`,
      hint: "`local function`, `f:read` colon method calls, and `require \"x\"` — Lua's signature."
    },
    {
      language: "JavaScript",
      filename: "data.js",
      difficulty: "hard",
      code: `const fs = require("fs");

function load(path) {
  const data = JSON.parse(fs.readFileSync(path, "utf8"));
  return Object.fromEntries(
    Object.entries(data).filter(([k, v]) => v !== null)
  );
}`,
      hint: "`require()`, `readFileSync`, and `filter(([k, v]) => ...)` — CommonJS JavaScript."
    },
    {
      language: "Go",
      filename: "data.go",
      difficulty: "hard",
      code: `package main

import (
    "encoding/json"
    "os"
)

func load(path string) map[string]interface{} {
    data, _ := os.ReadFile(path)
    var m map[string]interface{}
    json.Unmarshal(data, &m)
    return m
}`,
      hint: "`package main`, lowercase `func load(path string)`, and error-returning calls. Go."
    },
    {
      language: "Swift",
      filename: "data.swift",
      difficulty: "hard",
      code: `func load(path: String) -> [String: Any] {
    guard let data = try? String(contentsOfFile: path, encoding: .utf8) else {
        return [:]
    }
    return try! JSONSerialization.jsonObject(with: Data(data.utf8)) as! [String: Any]
}`,
      hint: "`guard let`, `try?`, and `->` return type with `[String: Any]`. Swift's safety syntax."
    },
    {
      language: "C#",
      filename: "Program.cs",
      difficulty: "hard",
      code: `using System;
using System.Collections.Generic;
using System.Linq;

class Data {
    public static Dictionary<string, object> Load(string path) {
        string text = System.IO.File.ReadAllText(path);
        return text.Split(Environment.NewLine)
                   .Where(l => !string.IsNullOrEmpty(l))
                   .ToDictionary(l => l);
    }
}`,
      hint: "`using System;`, PascalCase `public static`, and `ToDictionary` LINQ — C#."
    },
    {
      language: "Java",
      filename: "Data.java",
      difficulty: "hard",
      code: `import java.util.*;
import java.util.stream.*;

public class Data {
    public static Map<String, String> load(String path) throws Exception {
        String text = new String(Files.readAllBytes(Paths.get(path)));
        return Arrays.stream(text.split("\\n"))
                     .filter(l -> !l.isEmpty())
                     .collect(Collectors.toMap(l -> l, l -> l));
    }
}`,
      hint: "`public class`, `import java.util.*`, and `-> lambda`. Java, not C#, but easy to mix up."
    },
    {
      language: "Rust",
      filename: "main.rs",
      difficulty: "hard",
      code: `use std::fs;

fn main() {
    let data = fs::read_to_string("data.txt").expect("failed");
    let lines: Vec<&str> = data.lines().filter(|l| !l.is_empty()).collect();
    println!("{:?}", lines);
}`,
      hint: "`use std::fs`, `Vec<&str>` type annotations, and `{:?}` debug formatting. Rust."
    },
    {
      language: "C++",
      filename: "main.cpp",
      difficulty: "hard",
      code: `#include <iostream>
#include <fstream>
#include <vector>
#include <string>

int main() {
    std::ifstream file("data.txt");
    std::vector<std::string> lines;
    std::string line;
    while (std::getline(file, line)) {
        lines.push_back(line);
    }
    return 0;
}`,
      hint: "`std::ifstream`, `std::getline`, and `std::vector<std::string>`. C++, not C."
    },
    {
      language: "C",
      filename: "main.c",
      difficulty: "hard",
      code: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main(void) {
    FILE *file = fopen("data.txt", "r");
    char buffer[256];
    while (fgets(buffer, sizeof(buffer), file)) {
        printf("%s", buffer);
    }
    fclose(file);
    return 0;
}`,
      hint: "`FILE *`, `fopen`/`fgets`/`fclose`, and `printf` with no `std::` — plain C."
    },

    // ---------- TRICKY: new languages ----------
    {
      language: "Elixir",
      filename: "greet.ex",
      difficulty: "hard",
      code: `defmodule Greet do
  @moduledoc "A simple greeting"

  def greet(name) do
    message = "Hello, #{name}!"
    IO.puts(message)
  end
end

Greet.greet("World")`,
      hint: "`defmodule` and `do`/`end` blocks — Elixir's Erlang-tinted Ruby feel."
    },
    {
      language: "Haskell",
      filename: "Main.hs",
      difficulty: "hard",
      code: `module Main where

greet :: String -> String
greet name = "Hello, " ++ name ++ "!"

main :: IO ()
main = putStrLn (greet "World")`,
      hint: "`::` type signatures and `->` arrows, with no assignment syntax. Haskell."
    },
    {
      language: "Scala",
      filename: "Greet.scala",
      difficulty: "hard",
      code: `object Greet {
  def greet(name: String): String = {
    s"Hello, $name!"
  }

  def main(args: Array[String]): Unit = {
    println(greet("World"))
  }
}`,
      hint: "`object` singleton, `def greet(name: String): String =`, and `s\"...\"` interpolation. Scala."
    },
    {
      language: "Groovy",
      filename: "greet.groovy",
      difficulty: "hard",
      code: `def greet(name) {
    "Hello, ${name}!"
}

println greet("World")

def nums = [1, 2, 3]
def total = nums.sum()`,
      hint: "Dynamic `def`, `${}` interpolation, and optional parentheses — Groovy, Java's lighter sibling."
    },
    {
      language: "PowerShell",
      filename: "greet.ps1",
      difficulty: "hard",
      code: `function Greet {
    param([string]$name)
    $message = "Hello, $name!"
    Write-Output $message
}

Greet -name "World"`,
      hint: "`function`, `param`, and `$variable` with `Write-Output` — PowerShell."
    },
    {
      language: "Objective-C",
      filename: "greet.m",
      difficulty: "hard",
      code: `#import <Foundation/Foundation.h>

int main(int argc, const char * argv[]) {
    @autoreleasepool {
        NSString *name = @"World";
        NSString *message = [NSString stringWithFormat:@"Hello, %@!", name];
        NSLog(@"%@", message);
    }
    return 0;
}`,
      hint: "`@autoreleasepool`, `NSString *`, and `[...]` message syntax. Objective-C."
    },
    {
      language: "F#",
      filename: "Program.fs",
      difficulty: "hard",
      code: `let greet name =
    sprintf "Hello, %s!" name

[<EntryPoint>]
let main argv =
    printfn "%s" (greet "World")
    0`,
      hint: "`let` bindings, `sprintf`, and `[<EntryPoint>]` attribute — F#."
    },
    {
      language: "OCaml",
      filename: "greet.ml",
      difficulty: "hard",
      code: `let greet name =
  Printf.sprintf "Hello, %s!" name

let () =
  print_endline (greet "World")`,
      hint: "`let` without `in`, `Printf.sprintf`, and the `let () =` unit binding — OCaml."
    }
  ];

  // ======================= STATE =======================
  const state = {
    difficulty: "easy",
    questionCount: 10,
    pool: [],          // shuffled question pool
    index: 0,
    score: 0,
    streak: 0,
    correct: 0,
    total: 0,
    timer: null,
    timeLeft: 0,
    timeTotal: 0,
    answered: false
  };

  const DIFF_TIMES = { easy: 18, medium: 14, hard: 10 };
  const DIFF_HINTS = {
    easy: "Common, obvious languages like Python and HTML.",
    medium: "Similar syntaxes — look closely at print statements and declarations.",
    hard: "Obscure or look-alike languages — subtle syntax gives them away."
  };

  // ======================= DOM =======================
  const $ = (id) => document.getElementById(id);
  const screens = {
    start: $("start-screen"),
    game: $("game-screen"),
    results: $("results-screen")
  };

  // ======================= DIFFICULTY UI =======================
  document.querySelectorAll(".difficulty-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".difficulty-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.difficulty = btn.dataset.diff;
      $("diff-hint").textContent = DIFF_HINTS[state.difficulty];
    });
  });

  // ======================= GAME FLOW =======================
  function startGame() {
    state.questionCount = parseInt($("question-count").value, 10) || 10;
    state.index = 0;
    state.score = 0;
    state.streak = 0;
    state.correct = 0;
    state.total = 0;

    // Build pool: pull snippets matching difficulty, fall back to easy/medium if not enough.
    let pool = SNIPPETS.filter((s) => s.difficulty === state.difficulty);
    if (pool.length < state.questionCount) {
      const fallback = SNIPPETS.filter((s) => s.difficulty !== state.difficulty);
      pool = pool.concat(fallback);
    }
    // Shuffle and trim.
    state.pool = shuffle(pool).slice(0, state.questionCount);

    showScreen("game");
    nextQuestion();
  }

  function showScreen(name) {
    Object.values(screens).forEach((s) => s.classList.remove("active"));
    screens[name].classList.add("active");
  }

  function nextQuestion() {
    clearTimeout(state.timer);
    state.answered = false;

    if (state.index >= state.pool.length) {
      showResults();
      return;
    }

    const q = state.pool[state.index];
    $("score").textContent = state.score;
    $("streak").textContent = state.streak;
    $("question-num").textContent = `${state.index + 1}/${state.pool.length}`;
    $("code-filename").textContent = "snippet.txt";
    $("code-content").innerHTML = highlight(q.code, q.language);

    // Build options: correct + 3 distractors from other languages.
    const wrong = shuffle(SNIPPETS.filter((s) => s.language !== q.language))
      .map((s) => s.language);
    const uniqueWrong = [...new Set(wrong)].slice(0, 3);
    const options = shuffle([q.language, ...uniqueWrong]);

    const optionsEl = $("options");
    optionsEl.innerHTML = "";
    options.forEach((lang) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";
      btn.textContent = lang;
      btn.addEventListener("click", () => handleAnswer(btn, lang, q));
      optionsEl.appendChild(btn);
    });

    $("feedback").className = "feedback hidden";
    $("feedback").innerHTML = "";
    $("next-btn").classList.add("hidden");

    state.timeTotal = DIFF_TIMES[state.difficulty];
    state.timeLeft = state.timeTotal;
    startTimer();
  }

  function handleAnswer(btn, guess, q) {
    if (state.answered) return;
    state.answered = true;
    clearTimeout(state.timer);
    state.total++;

    const feedback = $("feedback");
    const isCorrect = guess === q.language;
    const allBtns = document.querySelectorAll(".option-btn");

    // Highlight all buttons.
    allBtns.forEach((b) => {
      b.disabled = true;
      if (b.textContent === q.language) b.classList.add("correct");
      if (b === btn && !isCorrect) b.classList.add("wrong");
    });

    if (isCorrect) {
      state.correct++;
      state.streak++;
      const base = { easy: 10, medium: 20, hard: 30 }[state.difficulty];
      const timeBonus = Math.round((state.timeLeft / state.timeTotal) * base);
      const points = base + timeBonus;
      state.score += points;
      feedback.className = "feedback correct";
      feedback.innerHTML = `<b>Correct!</b> It's ${q.language} (<code>${q.filename}</code>). +${points} pts <br>${q.hint}`;
    } else {
      state.streak = 0;
      feedback.className = "feedback wrong";
      feedback.innerHTML = `<b>Wrong.</b> The answer was <b>${q.language}</b> (<code>${q.filename}</code>). <br>${q.hint}`;
    }

    $("score").textContent = state.score;
    $("streak").textContent = state.streak;
    $("next-btn").classList.remove("hidden");
    $("next-btn").textContent =
      state.index + 1 >= state.pool.length ? "See Results" : "Next Question";
  }

  function startTimer() {
    const fill = $("timer-fill");
    const tick = () => {
      state.timeLeft -= 0.1;
      if (state.timeLeft <= 0) {
        state.timeLeft = 0;
        clearTimeout(state.timer);
        if (!state.answered) onTimeout();
      }
      const pct = Math.max(0, (state.timeLeft / state.timeTotal) * 100);
      fill.style.width = pct + "%";
      fill.classList.toggle("low", pct < 30);
      if (state.timeLeft > 0) state.timer = setTimeout(tick, 100);
    };
    tick();
  }

  function onTimeout() {
    if (state.answered) return;
    // Auto-answer as wrong with no selection highlighted.
    const q = state.pool[state.index];
    state.answered = true;
    state.total++;

    const feedback = $("feedback");
    document.querySelectorAll(".option-btn").forEach((b) => {
      b.disabled = true;
      if (b.textContent === q.language) b.classList.add("correct");
    });
    feedback.className = "feedback wrong";
    feedback.innerHTML = `<b>Time's up!</b> The answer was <b>${q.language}</b>. <br>${q.hint}`;
    $("next-btn").classList.remove("hidden");
    $("next-btn").textContent =
      state.index + 1 >= state.pool.length ? "See Results" : "Next Question";
  }

  function showResults() {
    const acc = state.total ? Math.round((state.correct / state.total) * 100) : 0;
    $("final-score").textContent = state.score;
    $("final-correct").textContent = `${state.correct}/${state.total}`;
    $("final-accuracy").textContent = acc + "%";
    $("best-score").textContent = loadBest();
    $("results-title").textContent = scoreTitle(acc);
    saveBest(state.score);
    showScreen("results");
  }

  function scoreTitle(acc) {
    if (acc >= 90) return "Language Expert!";
    if (acc >= 70) return "Well Done!";
    if (acc >= 50) return "Not Bad";
    return "Keep Practicing";
  }

  // ======================= BEST SCORE (localStorage) =======================
  function loadBest() {
    try { return parseInt(localStorage.getItem("glg-best"), 10) || 0; }
    catch (e) { return 0; }
  }
  function saveBest(score) {
    try {
      const best = loadBest();
      if (score > best) localStorage.setItem("glg-best", String(score));
    } catch (e) { /* ignore */ }
  }

  // ======================= UTILITIES =======================
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  // Lightweight inline syntax highlighter (escaping-aware).
  function highlight(code, language) {
    const escaped = escapeHtml(code);
    return applyHighlights(escaped, language);
  }

  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function applyHighlights(code, language) {
    const tokenSpecs = {
      keyword: /\b(def|return|if|else|elif|for|while|import|from|class|public|static|void|int|new|let|const|var|function|package|using|struct|select|where|and|or|not|in|local|end|fun|val|do|done|echo|puts|print|printf|println|foreach|as|with|case|switch|break|continue|try|catch|throw|null|true|false|get|set|var\b)\b/g
    };
    // Note: full regex is approximated; comment + string pass first for safety.
    return code
      .replace(/(\/\/[^\n]*|\/\*[\s\S]*?\*\/|#[^\n]*|--[^\n]*|<!--[\s\S]*?-->)/g,
        (m) => `<span class="tok-comment">${m}</span>`)
      .replace(/("[^"\n]*"|'[^'\n]*'|`[^`]*`)/g,
        (m) => `<span class="tok-string">${m}</span>`)
      .replace(/\b(\d[\d_]*\.?\d*)\b/g,
        (m) => `<span class="tok-number">${m}</span>`)
      .replace(tokenSpecs.keyword,
        (m) => `<span class="tok-keyword">${m}</span>`);
  }

  // ======================= BINDINGS =======================
  $("start-btn").addEventListener("click", startGame);
  $("next-btn").addEventListener("click", () => {
    state.index++;
    nextQuestion();
  });
  $("play-again-btn").addEventListener("click", startGame);
  $("home-btn").addEventListener("click", () => showScreen("start"));
})();
