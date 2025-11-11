const players = [
        { name: "Babar Azam", 
          role: "Batsman",
          team: "Pakistan" 
        },
        { name: "Shaheen Afridi",
          role: "Bowler", 
          team: "Pakistan" 
        },
        { name: "Virat Kohli", 
          role: "Batsman", 
          team: "India" 
        },
        { name: "Rohit Sharma", 
          role: "Batsman", 
          team: "India" 
        } ,
        { name: "Joe Root", 
          role: "Batsman", 
          team: "England" 
        },
        { name: "Ben Stokes", 
          role: "All-rounder", 
          team: "England" 
        },
        { name: "Kane Williamson", 
          role: "Batsman", 
          team: "New Zealand" 
        },
        { name: "Trent Boult", 
          role: "Bowler", 
          team: "New Zealand" 
        },
        { name: "Steve Smith", 
          role: "Batsman", 
          team: "Australia" 
        },
        { name: "Mitchell Starc", 
          role: "Bowler", 
          team: "Australia" 
        }
    ];

    const playerUI = document.getElementById("playerUI");

    players.forEach(player => {
        playerUI.innerHTML += `
        <div class="card">
            <div class="player-name">${player.name}</div>
            <div>Role: ${player.role}</div>
            <div class="team">Team: ${player.team}</div>
        </div>`;
    });