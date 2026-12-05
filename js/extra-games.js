window.ExtraGames = (() => {
  const mount = (ctx, title, description) => {
    const main = document.querySelector("#main");
    main.textContent = "";
    const back = ctx.E("button", "", "← Back");
    back.onclick = ctx.back;
    main.append(back, ctx.E("h2", "", title), ctx.E("p", "mu", description));
    const area = ctx.E("div", "xg-area");
    main.append(area);
    return area;
  };
  const button = (ctx, label, action, primary) => {
    const b = ctx.E("button", primary ? "p" : "", label);
    b.onclick = action;
    return b;
  };
  const shuffle = values => {
    const copy = [...values];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.random() * (i + 1) | 0;
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  };

  function minesweeper(ctx) {
    const area = mount(ctx, "Minesweeper", "Reveal every safe square. Right-click or use Flag mode to mark a mine.");
    const size = 9, mineCount = 10, cells = Array(size * size).fill(null).map(() => ({mine:false,open:false,flag:false,count:0}));
    let placed = false, ended = false, flagMode = false, opened = 0, flags = 0;
    const top = ctx.E("div", "row");
    const status = ctx.E("span", "xg-status");
    const grid = ctx.E("div", "xg-mine-grid");
    const controls = ctx.E("div", "row");
    const draw = () => {
      status.textContent = ended ? (opened === size * size - mineCount ? "You cleared the field!" : "Boom! Game over.") : `${mineCount - flags} mines left`;
      grid.textContent = "";
      cells.forEach((cell, index) => {
        const b = ctx.E("button", "xg-mine-cell" + (cell.open ? " open" : "") + (cell.mine && ended ? " mine" : ""));
        b.setAttribute("aria-label", cell.flag ? "Flagged square" : cell.open ? `${cell.count || "Empty square"}` : "Hidden square");
        b.textContent = cell.mine && ended ? "💣" : cell.flag ? "🚩" : cell.open ? (cell.count || "") : "";
        b.disabled = ended || cell.open;
        b.onclick = () => {
          if (flagMode) toggleFlag(index);
          else reveal(index);
        };
        b.oncontextmenu = e => { e.preventDefault(); toggleFlag(index); };
        grid.append(b);
      });
    };
    const placeMines = safe => {
      const candidates = shuffle(cells.map((_, i) => i).filter(i => i !== safe)).slice(0, mineCount);
      candidates.forEach(i => { cells[i].mine = true; });
      cells.forEach((cell, i) => {
        if (cell.mine) return;
        cell.count = neighbors(i).filter(n => cells[n].mine).length;
      });
      placed = true;
    };
    const neighbors = i => {
      const x = i % size, y = Math.floor(i / size), out = [];
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
        const nx = x + dx, ny = y + dy;
        if ((dx || dy) && nx >= 0 && nx < size && ny >= 0 && ny < size) out.push(ny * size + nx);
      }
      return out;
    };
    const reveal = start => {
      if (ended || cells[start].flag) return;
      if (!placed) placeMines(start);
      const queue = [start];
      while (queue.length) {
        const i = queue.pop(), cell = cells[i];
        if (cell.open || cell.flag || cell.mine) continue;
        cell.open = true; opened++;
        if (!cell.count) neighbors(i).forEach(n => { if (!cells[n].open && !cells[n].mine) queue.push(n); });
      }
      if (cells[start].mine) { ended = true; }
      else if (opened === size * size - mineCount) { ended = true; ctx.win("Minesweeper"); }
      draw();
    };
    const toggleFlag = i => {
      if (ended || cells[i].open) return;
      cells[i].flag = !cells[i].flag;
      flags += cells[i].flag ? 1 : -1;
      draw();
    };
    const flag = button(ctx, "🚩 Flag mode: off", () => { flagMode = !flagMode; flag.textContent = `🚩 Flag mode: ${flagMode ? "on" : "off"}`; });
    controls.append(flag, button(ctx, "New game", () => minesweeper(ctx)));
    top.append(status);
    area.append(top, controls, grid);
    draw();
  }

  function sudoku(ctx) {
    const area = mount(ctx, "Sudoku", "Fill each row, column, and 3×3 box with the digits 1–9.");
    const puzzle = "530070000600195000098000060800060003400803001700020006060000280000419005000080079";
    const solution = "534678912672195348198342567859761423426853791713924856961537284287419635345286179";
    const grid = ctx.E("div", "xg-sudoku-grid"), inputs = [];
    for (let i = 0; i < 81; i++) {
      const input = document.createElement("input");
      input.className = "xg-sudoku-cell" + (puzzle[i] !== "0" ? " given" : "");
      input.inputMode = "numeric"; input.maxLength = 1; input.setAttribute("aria-label", `Row ${Math.floor(i / 9) + 1}, column ${i % 9 + 1}`);
      if (puzzle[i] !== "0") { input.value = puzzle[i]; input.readOnly = true; }
      else input.oninput = () => { input.value = input.value.replace(/[^1-9]/g, "").slice(0, 1); input.classList.remove("wrong"); };
      inputs.push(input); grid.append(input);
    }
    const status = ctx.E("p", "xg-status", "One puzzle is ready.");
    let won = false;
    const check = () => {
      if (won) return;
      let solved = true;
      inputs.forEach((input, i) => {
        const correct = input.value === solution[i];
        input.classList.toggle("wrong", !correct && !!input.value);
        if (!correct) solved = false;
      });
      if (solved) { won = true; status.textContent = "Solved! Great work."; ctx.win("Sudoku"); }
      else status.textContent = "Not quite yet — incorrect entries are highlighted.";
    };
    area.append(grid, status, button(ctx, "Check solution", check, true));
  }

  function reversi(ctx) {
    const area = mount(ctx, "Reversi", "Play dark against the computer. Capture more pieces than your opponent.");
    const board = Array(64).fill(0);
    board[27] = 2; board[28] = 1; board[35] = 1; board[36] = 2;
    let turn = 1, ended = false;
    const grid = ctx.E("div", "xg-reversi-grid"), status = ctx.E("p", "xg-status");
    const moves = player => {
      const found = [];
      for (let i = 0; i < 64; i++) if (!board[i]) {
        const x = i % 8, y = i >> 3, flips = [];
        for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) if (dx || dy) {
          let nx = x + dx, ny = y + dy, line = [];
          while (nx >= 0 && nx < 8 && ny >= 0 && ny < 8 && board[ny * 8 + nx] === 3 - player) {
            line.push(ny * 8 + nx); nx += dx; ny += dy;
          }
          if (line.length && nx >= 0 && nx < 8 && ny >= 0 && ny < 8 && board[ny * 8 + nx] === player) flips.push(...line);
        }
        if (flips.length) found.push({i, flips});
      }
      return found;
    };
    const finish = () => {
      ended = true;
      const dark = board.filter(x => x === 1).length, light = board.filter(x => x === 2).length;
      render();
      status.textContent = `Game over — dark ${dark}, light ${light}. ${dark === light ? "It’s a draw." : dark > light ? "You win!" : "Computer wins."}`;
      if (dark > light) ctx.win("Reversi");
    };
    const render = () => {
      const dark = board.filter(x => x === 1).length, light = board.filter(x => x === 2).length;
      if (!ended) status.textContent = turn === 1 ? `Your turn · dark ${dark} — light ${light}` : `Computer thinking · dark ${dark} — light ${light}`;
      grid.textContent = "";
      for (let i = 0; i < 64; i++) {
        const b = ctx.E("button", "xg-reversi-cell");
        b.setAttribute("aria-label", `Square ${i + 1}${board[i] ? board[i] === 1 ? ", dark" : ", light" : ""}`);
        if (board[i]) b.append(ctx.E("span", "xg-disc " + (board[i] === 1 ? "dark" : "light")));
        b.disabled = ended || turn !== 1 || !!board[i] || !moves(1).some(m => m.i === i);
        b.onclick = () => makeMove(i, 1);
        grid.append(b);
      }
    };
    const makeMove = (i, player) => {
      const move = moves(player).find(m => m.i === i);
      if (!move || ended) return;
      board[i] = player; move.flips.forEach(j => { board[j] = player; });
      const next = 3 - player;
      if (moves(next).length) turn = next;
      else if (moves(player).length) turn = player;
      else { render(); finish(); return; }
      render();
      if (turn === 2) {
        const options = moves(2);
        if (!options.length) { turn = 1; render(); return; }
        options.sort((a, b) => ((b.i % 8 === 0 || b.i % 8 === 7) && (b.i < 8 || b.i >= 56) ? 100 : 0) + b.flips.length -
          (((a.i % 8 === 0 || a.i % 8 === 7) && (a.i < 8 || a.i >= 56) ? 100 : 0) + a.flips.length));
        makeMove(options[0].i, 2);
      }
    };
    area.append(status, grid, button(ctx, "New game", () => reversi(ctx)));
    render();
  }

  function mastermind(ctx) {
    const area = mount(ctx, "Mastermind", "Crack the four-color code in 10 tries. Black pins are exact; white pins are the right color elsewhere.");
    const colors = ["🔴", "🔵", "🟢", "🟡", "🟣", "🟠"], secret = Array.from({length:4}, () => Math.random() * colors.length | 0);
    let guesses = [], done = false;
    const board = ctx.E("div", "xg-master-board"), status = ctx.E("p", "xg-status");
    const feedback = guess => {
      let exact = 0, left = Array(colors.length).fill(0), right = Array(colors.length).fill(0);
      guess.forEach((v, i) => { if (v === secret[i]) exact++; else { left[v]++; right[secret[i]]++; } });
      return `${"●".repeat(exact)}${"○".repeat(left.reduce((n, v, i) => n + Math.min(v, right[i]), 0))}`;
    };
    const render = () => {
      board.textContent = "";
      guesses.forEach((g, i) => {
        const row = ctx.E("div", "xg-code-row");
        row.append(ctx.E("span", "", g.map(x => colors[x]).join(" ")), ctx.E("small", "", feedback(g) || "—"));
        board.append(row);
      });
      if (!done && guesses.length < 10) {
        let current = Array(4).fill(0);
        const controls = ctx.E("div", "row");
        for (let i = 0; i < 4; i++) {
          const sel = document.createElement("select");
          colors.forEach((color, v) => { const o = document.createElement("option"); o.value = v; o.textContent = color; sel.append(o); });
          sel.onchange = () => { current[i] = Number(sel.value); };
          current[i] = 0; controls.append(sel);
        }
        const submit = button(ctx, "Submit guess", () => {
          guesses.push(current.slice());
          if (current.every((v, i) => v === secret[i])) { done = true; status.textContent = "Code cracked!"; ctx.win("Mastermind"); }
          else if (guesses.length === 10) { done = true; status.textContent = `Out of tries — the code was ${secret.map(x => colors[x]).join(" ")}`; }
          else status.textContent = `Guess ${guesses.length} of 10`;
          render();
        }, true);
        board.append(controls, submit);
      }
    };
    area.append(status, board, button(ctx, "New game", () => mastermind(ctx)));
    status.textContent = "Guess 1 of 10";
    render();
  }

  function puzzle15(ctx) {
    const area = mount(ctx, "15 Puzzle", "Slide tiles into order. The puzzle starts in a solvable arrangement.");
    const grid = ctx.E("div", "xg-puzzle-grid"), status = ctx.E("p", "xg-status");
    let board, moves = 0, ended = false;
    const neighbors = i => [i % 4 ? i - 1 : -1, i % 4 < 3 ? i + 1 : -1, i > 3 ? i - 4 : -1, i < 12 ? i + 4 : -1].filter(x => x >= 0);
    const reset = () => {
      board = Array.from({length:16}, (_, i) => (i + 1) % 16); let blank = 15, previous = -1;
      for (let n = 0; n < 120; n++) {
        const choices = neighbors(blank).filter(x => x !== previous);
        const next = choices[Math.random() * choices.length | 0];
        [board[blank], board[next]] = [board[next], board[blank]];
        previous = blank; blank = next;
      }
      moves = 0; ended = false; render();
    };
    const render = () => {
      status.textContent = `${moves} ${moves === 1 ? "move" : "moves"}`;
      grid.textContent = "";
      board.forEach((tile, i) => {
        const b = ctx.E("button", "xg-puzzle-tile" + (!tile ? " empty" : ""));
        b.textContent = tile || ""; b.disabled = ended;
        b.onclick = () => {
          const blank = board.indexOf(0);
          if (!neighbors(blank).includes(i)) return;
          [board[blank], board[i]] = [board[i], board[blank]];
          moves++;
          if (board.every((v, j) => v === (j + 1) % 16)) { ended = true; status.textContent = `Solved in ${moves} moves!`; ctx.win("15 Puzzle"); }
          render();
        };
        grid.append(b);
      });
    };
    area.append(status, grid, button(ctx, "Shuffle", reset));
    reset();
  }

  function battleship(ctx) {
    const area = mount(ctx, "Battleship", "Find and sink the computer’s fleet. Ships are hidden until hit or sunk.");
    const size = 8, shipSizes = [4, 3, 3, 2], enemyShots = Array(64).fill(""), playerShots = Array(64).fill("");
    let enemyFleet, playerFleet, enemyHits = 0, playerHits = 0, ended = false;
    const makeFleet = () => {
      const occupied = new Set();
      shipSizes.forEach(length => {
        let placed = false;
        while (!placed) {
          const horizontal = Math.random() < .5, x = Math.random() * size | 0, y = Math.random() * size | 0;
          const cells = Array.from({length}, (_, n) => [x + (horizontal ? n : 0), y + (horizontal ? 0 : n)]);
          if (cells.some(([cx, cy]) => cx >= size || cy >= size || occupied.has(cy * size + cx))) continue;
          cells.forEach(([cx, cy]) => occupied.add(cy * size + cx));
          placed = true;
        }
      });
      return occupied;
    };
    enemyFleet = makeFleet(); playerFleet = makeFleet();
    const status = ctx.E("p", "xg-status"), boards = ctx.E("div", "xg-battle-boards");
    const enemyPanel = ctx.E("div", "xg-battle-panel"), playerPanel = ctx.E("div", "xg-battle-panel");
    const grid = ctx.E("div", "xg-battle-grid"), ownGrid = ctx.E("div", "xg-battle-grid");
    const render = () => {
      status.textContent = ended ? (enemyHits === enemyFleet.size ? "You sank the fleet! You win." : "Your fleet was sunk. Game over.") :
        `Enemy ships hit: ${enemyHits}/${enemyFleet.size} · Your ships hit: ${playerHits}/${playerFleet.size}`;
      grid.textContent = ""; ownGrid.textContent = "";
      for (let i = 0; i < 64; i++) {
        const b = ctx.E("button", "xg-battle-cell");
        const hit = enemyShots[i];
        b.textContent = hit === "hit" ? "✹" : hit === "miss" ? "·" : "";
        b.classList.toggle("hit", hit === "hit"); b.classList.toggle("miss", hit === "miss");
        b.setAttribute("aria-label", hit ? `${hit} at row ${Math.floor(i / size) + 1}, column ${i % size + 1}` : `Fire at enemy row ${Math.floor(i / size) + 1}, column ${i % size + 1}`);
        b.disabled = ended || !!hit;
        b.onclick = () => fire(i);
        grid.append(b);
        const own = ctx.E("span", "xg-battle-own" + (playerShots[i] === "hit" ? " hit" : playerShots[i] === "miss" ? " miss" : ""));
        own.textContent = playerShots[i] === "hit" ? "✹" : playerShots[i] === "miss" ? "·" : playerFleet.has(i) ? "▰" : "";
        own.setAttribute("aria-label", playerShots[i] ? `Your ship ${playerShots[i]}` : playerFleet.has(i) ? "Your ship" : "Water");
        ownGrid.append(own);
      }
    };
    const fire = i => {
      if (ended || enemyShots[i]) return;
      enemyShots[i] = enemyFleet.has(i) ? "hit" : "miss";
      if (enemyShots[i] === "hit") enemyHits++;
      if (enemyHits === enemyFleet.size) { ended = true; ctx.win("Battleship"); render(); return; }
      const available = playerShots.map((value, index) => value ? -1 : index).filter(index => index >= 0);
      const shot = available[Math.random() * available.length | 0];
      playerShots[shot] = playerFleet.has(shot) ? "hit" : "miss";
      if (playerShots[shot] === "hit") playerHits++;
      if (playerHits === playerFleet.size) ended = true;
      render();
    };
    enemyPanel.append(ctx.E("h3", "", "Enemy waters"), grid);
    playerPanel.append(ctx.E("h3", "", "Your fleet"), ownGrid);
    boards.append(enemyPanel, playerPanel);
    area.append(status, boards, button(ctx, "New game", () => battleship(ctx)));
    render();
  }

  function wordScramble(ctx) {
    const area = mount(ctx, "Word Scramble", "Unscramble 10 words. Use the clue if you get stuck.");
    const words = [
      ["planet", "A world that orbits a star"], ["puzzle", "A problem to solve for fun"], ["garden", "A place to grow flowers"],
      ["orange", "A citrus fruit and a color"], ["castle", "A fortified home for royalty"], ["rocket", "A vehicle launched into space"],
      ["bridge", "A structure that crosses water or a road"], ["camera", "A device for taking photos"], ["forest", "A large area of trees"],
      ["silver", "A shiny precious metal"], ["island", "Land surrounded by water"], ["window", "An opening in a wall with glass"]
    ];
    let round = 0, score = 0, items = shuffle(words).slice(0, 10), current, solved = false;
    const prompt = ctx.E("h3", "xg-scramble-word"), clue = ctx.E("p", "mu"), status = ctx.E("p", "xg-status");
    const input = document.createElement("input");
    input.autocomplete = "off"; input.setAttribute("aria-label", "Your answer");
    const draw = () => {
      solved = false;
      if (round >= items.length) {
        prompt.textContent = `Final score: ${score}/10`; clue.textContent = score >= 7 ? "Excellent work!" : "Play again to beat your score.";
        input.remove(); submit.remove();
        if (score >= 7) ctx.win("Word Scramble");
        return;
      }
      current = items[round];
      let scrambled = shuffle(current[0].split("")).join("");
      if (scrambled === current[0]) scrambled = current[0].slice(1) + current[0][0];
      prompt.textContent = scrambled.split("").join(" ").toUpperCase();
      clue.textContent = `Clue: ${current[1]}`;
      status.textContent = `Round ${round + 1} of 10 · Score ${score}`;
      input.value = ""; input.disabled = false; submit.disabled = false;
    };
    const submit = button(ctx, "Check", () => {
      if (solved) { round++; draw(); return; }
      if (input.value.trim().toLowerCase() === current[0]) {
        score++; solved = true; status.textContent = "Correct!"; submit.textContent = round === 9 ? "Finish" : "Next word";
        input.disabled = true;
      } else {
        status.textContent = `Not that one — try again. First letter: ${current[0][0].toUpperCase()}`;
        input.select();
      }
    }, true);
    input.onkeydown = e => { if (e.key === "Enter") submit.click(); };
    area.append(prompt, clue, input, submit, status, button(ctx, "New game", () => wordScramble(ctx)));
    draw();
  }

  return { minesweeper, sudoku, reversi, mastermind, puzzle15, battleship, wordScramble };
})();
