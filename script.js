let cpuMove = '';

let score = JSON.parse(localStorage.getItem('score')) || { wins: 0, losses: 0, ties: 0 }

updateScoreElement();

// if(!score){
//     score={
//         wins:0,
//         losses:0,
//         ties:0
//     }
// }

function updateScoreElement() {
    document.querySelector('.js-score').innerHTML = `Wins: ${score.wins} Losses: ${score.losses} Ties: ${score.ties}`
}

function pickCpuMove() {
    const random = Math.random();
    if (random >= 0 && random < 1 / 3) {
        cpuMove = 'rock';
    }
    else if (random >= 1 / 3 && random < 2 / 3) {
        cpuMove = 'paper';
    }
    else {
        cpuMove = 'scissors';
    }
    return cpuMove;
}

let intervalID;
function autoPlay() {
    const autoElement = document.querySelector('.js-auto');
    if (autoElement.innerHTML == 'Auto Play') {
        intervalID = setInterval(function () {
            const playerMove = pickCpuMove();
            playGame(playerMove);
        }, 1000);
        autoElement.innerHTML = 'Stop Play';
    }
    else if (autoElement.innerHTML =='Stop Play'){
        clearInterval(intervalID);
        autoElement.innerHTML = 'Auto Play';
    }
}

function playGame(playerMove) {
    cpuMove = pickCpuMove();
    let result = '';

    if (playerMove === 'paper') {
        if (cpuMove === 'rock') {
            result = 'You win'
        } else if (cpuMove === 'paper') {
            result = 'Tie'
        } else if (cpuMove === 'scissors') {
            result = 'You lose'
        }

    } else if (playerMove === 'rock') {
        if (cpuMove === 'rock') {
            result = 'Tie'
        } else if (cpuMove === 'paper') {
            result = 'You lose'
        } else if (cpuMove === 'scissors') {
            result = 'You win'
        }

    } else if (playerMove === 'scissors') {
        cpuMove === 'rock' ? result = 'You lose' : cpuMove === 'paper' ? result = 'You win' : result = 'Tie';
    }

    if (result === 'You win') {
        score.wins++;
    } else if (result === 'You lose') {
        score.losses++;
    } else if (result === 'Tie') {
        score.ties++;
    }

    localStorage.setItem('score', JSON.stringify(score))

    updateScoreElement();
    document.querySelector('.js-result  ').innerHTML = result;
    document.querySelector('.js-moves').innerHTML = `You <img src="images/${playerMove}-emoji.png" alt="" class="move-icon"> <img src="images/${cpuMove}-emoji.png" alt="" class="move-icon"> Computer`;
    //             alert(`You picked ${playerMove}. The computer picked ${cpuMove}. ${result}
    // Wins: ${score.wins} Losses: ${score.losses} Ties: ${score.ties}`)
}