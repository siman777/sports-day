const output = document.querySelector("#output");

function print(text) {
    output.append(text + "\n");
}

function showScores(label, scores) {
    print(label);
    for (let score of scores) {
        print(`${score.team}: ${score.points} points`);
    }
}

function OpeningCeremony(callback) {
    const scores = [
        { team: "red", time: 0, points: 0 },
        { team: "blue", time: 0, points: 0 },
        { team: "green", time: 0, points: 0 },
        { team: "yellow", time: 0, points: 0 }
    ];

    showScores("Starting scores:", scores);

    let seconds = 0;
    const timer = setInterval(() => {
        seconds++;
        print(`Opening ceremony: ${seconds}/3`);

        if (seconds === 3) {
            clearInterval(timer);
            callback(scores);
        }
    }, 1000);
}

function Race100M(scores, callback) {
    print("\n100 m race");

    setTimeout(() => {
        showScores("Before:", scores);
        let winner = scores[0];

        for (let score of scores) {
            score.time = Math.floor(Math.random() * 6) + 10;
            print(`${score.team} ran in ${score.time} seconds`);

            if (score.time < winner.time) {
                winner = score;
            }
        }

        winner.points += 10;
        print(`Race winner: ${winner.team}`);
        showScores("After:", scores);
        callback(scores);
    }, 3000);
}

function LongJump(scores, callback) {
    print("\nLong jump");

    setTimeout(() => {
        showScores("Before:", scores);
        const randomIndex = Math.floor(Math.random() * scores.length);
        const winner = scores[randomIndex];

        winner.points += 10;
        print(`Long jump winner: ${winner.team}`);
        showScores("After:", scores);
        callback(scores);
    }, 2000);
}

function HighJump(scores, callback) {
    print("\nHigh jump");

    setTimeout(() => {
        showScores("Before:", scores);

        const name = prompt("Which team won the high jump?");
        const team = (name || "").trim().toLowerCase();
        const winner = scores.find((score) => score.team === team);

        if (winner) {
            winner.points += 10;
            print(`High jump winner: ${winner.team}`);
        } else {
            print("No points awarded");
        }

        showScores("After:", scores);
        callback(scores);
    }, 2000);
}

function AwardCeremony(scores) {
    print("\nFinal standings");

    scores.sort((a, b) => b.points - a.points);
    let position = 1;

    for (let i = 0; i < scores.length; i++) {
        if (i > 0 && scores[i].points < scores[i - 1].points) {
            position = i + 1;
        }

        print(`${position}. ${scores[i].team}: ${scores[i].points} points`);

        if (position === 1) {
            print(`   Winner: ${scores[i].team}`);
        }
    }
}

OpeningCeremony((scores) => {
    Race100M(scores, (scores) => {
        LongJump(scores, (scores) => {
            HighJump(scores, AwardCeremony);
        });
    });
});