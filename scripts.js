const panel = document.querySelector(".info-panel");

function resetPanel() {
  document.getElementById("stateTitle").innerText = "Do you like flags?";
  document.getElementById("stateSubtitle").innerText = "";
  document.getElementById("stateFact").innerText =
    "Click on a state to learn more about its flag, including when it was adopted and what its symbols represent.";

  const flag = document.getElementById("stateFlag");
  flag.src = "";
  flag.alt = "";
  flag.style.display = "none";
}

const stateData = {

AL: {
  name: "Alabama",
  flag: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/Flag_of_Alabama.svg/3840px-Flag_of_Alabama.svg.png",
  fact: "",
  adopted: "February 16, 1895"
},
AK: {
  name: "Alaska",
  flag: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/Flag_of_Alaska.svg/3840px-Flag_of_Alaska.svg.png",
  fact: "",
  adopted: "May 2, 1927"
},
AZ: {
  name: "Arizona",
  flag: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9d/Flag_of_Arizona.svg/3840px-Flag_of_Arizona.svg.png",
  fact: "",
  adopted: "February 27, 1917"
},
AR: {
  name: "Arkansas",
  flag: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9d/Flag_of_Arkansas.svg/3840px-Flag_of_Arkansas.svg.png",
  fact: "",
  adopted: "February 26, 1913"
},
CA: {
  name: "California",
  flag: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/01/Flag_of_California.svg/3840px-Flag_of_California.svg.png",
  fact: "",
  adopted: "February 3, 1911"
},
CO: {
  name: "Colorado",
  flag: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/46/Flag_of_Colorado.svg/3840px-Flag_of_Colorado.svg.png",
  fact: "",
  adopted: "June 5, 1911"
},
CT: {
  name: "Connecticut",
  flag: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/96/Flag_of_Connecticut.svg/1920px-Flag_of_Connecticut.svg.png",
  fact: "",
  adopted: "September 9, 1897"
},
DE: {
  name: "Delaware",
  flag: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c6/Flag_of_Delaware.svg/3840px-Flag_of_Delaware.svg.png",
  fact: "",
  adopted: "July 24, 1913"
},
FL: {
  name: "Florida",
  flag: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f7/Flag_of_Florida.svg/3840px-Flag_of_Florida.svg.png",
  fact: "",
  adopted: "November 6, 1900"
},
GA: {
  name: "Georgia",
  flag: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/08/Flag_of_the_State_of_Georgia.svg/3840px-Flag_of_the_State_of_Georgia.svg.png",
  fact: "",
  adopted: "February 19, 2003"
},
HI: {
  name: "Hawaii",
  flag: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ef/Flag_of_Hawaii.svg/3840px-Flag_of_Hawaii.svg.png",
  fact: "",
  adopted: "May 25, 1845"
},
ID: {
  name: "Idaho",
  flag: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Flag_of_Idaho.svg/1920px-Flag_of_Idaho.svg.png",
  fact: "",
  adopted: "March 12, 1907"
},
IL: {
  name: "Illinois",
  flag: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/01/Flag_of_Illinois.svg/3840px-Flag_of_Illinois.svg.png",
  fact: "",
  adopted: "September 17, 1969"
},
IN: {
  name: "Indiana",
  flag: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ac/Flag_of_Indiana.svg/3840px-Flag_of_Indiana.svg.png",
  fact: "",
  adopted: "May 31, 1917"
},
IA: {
  name: "Iowa",
  flag: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/aa/Flag_of_Iowa.svg/3840px-Flag_of_Iowa.svg.png",
  fact: "",
  adopted: "March 29, 1921"
},
KS: {
  name: "Kansas",
  flag: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/da/Flag_of_Kansas.svg/3840px-Flag_of_Kansas.svg.png",
  fact: "",
  adopted: "September 24, 1961"
},
KY: {
  name: "Kentucky",
  flag: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8d/Flag_of_Kentucky.svg/3840px-Flag_of_Kentucky.svg.png",
  fact: "",
  adopted: "March 26, 1918"
},
LA: {
  name: "Louisiana",
  flag: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e0/Flag_of_Louisiana.svg/3840px-Flag_of_Louisiana.svg.png",
  fact: "",
  adopted: "July 1, 1912"
},
ME: {
  name: "Maine",
  flag: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/df/Flag_of_the_State_of_Maine.svg/1920px-Flag_of_the_State_of_Maine.svg.png",
  fact: "",
  adopted: "February 23, 1909"
},
MD: {
  name: "Maryland",
  flag: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a0/Flag_of_Maryland.svg/3840px-Flag_of_Maryland.svg.png",
  fact: "",
  adopted: "March 9, 1904"
},
MA: {
  name: "Massachusetts",
  flag: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f2/Flag_of_Massachusetts.svg/3840px-Flag_of_Massachusetts.svg.png",
  fact: "",
  adopted: "March 18, 1908"
},
MI: {
  name: "Michigan",
  flag: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/Flag_of_Michigan.svg/3840px-Flag_of_Michigan.svg.png",
  fact: "",
  adopted: "August 1, 1911"
},
MN: {
  name: "Minnesota",
  flag: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b9/Flag_of_Minnesota.svg/3840px-Flag_of_Minnesota.svg.png",
  fact: "",
  adopted: "May 11, 2024"
},
MS: {
  name: "Mississippi",
  flag: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/42/Flag_of_Mississippi.svg/3840px-Flag_of_Mississippi.svg.png",
  fact: "",
  adopted: "January 11, 2021"
},
MO: {
  name: "Missouri",
  flag: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/Flag_of_Missouri.svg/3840px-Flag_of_Missouri.svg.png",
  fact: "",
  adopted: "March 22, 1913"
},
MT: {
  name: "Montana",
  flag: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cb/Flag_of_Montana.svg/3840px-Flag_of_Montana.svg.png",
  fact: "",
  adopted: "July 1, 1981"
},
NE: {
  name: "Nebraska",
  flag: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/Flag_of_Nebraska.svg/3840px-Flag_of_Nebraska.svg.png",
  fact: "",
  adopted: "April 2, 1925"
},
NV: {
  name: "Nevada",
  flag: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f1/Flag_of_Nevada.svg/3840px-Flag_of_Nevada.svg.png",
  fact: "",
  adopted: "March 26, 1929"
},
NH: {
  name: "New Hampshire",
  flag: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/28/Flag_of_New_Hampshire.svg/3840px-Flag_of_New_Hampshire.svg.png",
  fact: "",
  adopted: "1909"
},
NJ: {
  name: "New Jersey",
  flag: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/92/Flag_of_New_Jersey.svg/3840px-Flag_of_New_Jersey.svg.png",
  fact: "",
  adopted: "May 11, 1896"
},
NM: {
  name: "New Mexico",
  flag: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c3/Flag_of_New_Mexico.svg/3840px-Flag_of_New_Mexico.svg.png",
  fact: "",
  adopted: "March 19, 1925"
},
NY: {
  name: "New York",
  flag: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/Flag_of_New_York.svg/3840px-Flag_of_New_York.svg.png",
  fact: "",
  adopted: "April 2, 1901"
},
NC: {
  name: "North Carolina",
  flag: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bb/Flag_of_North_Carolina.svg/3840px-Flag_of_North_Carolina.svg.png",
  fact: "",
  adopted: "March 9, 1885"
},
ND: {
  name: "North Dakota",
  flag: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ee/Flag_of_North_Dakota.svg/1920px-Flag_of_North_Dakota.svg.png",
  fact: "",
  adopted: "March 11, 1911"
},
OH: {
  name: "Ohio",
  flag: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4c/Flag_of_Ohio.svg/3840px-Flag_of_Ohio.svg.png",
  fact: "",
  adopted: "May 9, 1902"
},
OK: {
  name: "Oklahoma",
  flag: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Flag_of_Oklahoma.svg/3840px-Flag_of_Oklahoma.svg.png",
  fact: "",
  adopted: "1941"
},
OR: {
  name: "Oregon",
  flag: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b9/Flag_of_Oregon.svg/3840px-Flag_of_Oregon.svg.png",
  fact: "",
  adopted: "April 15, 1925"
},
PA: {
  name: "Pennsylvania",
  flag: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f7/Flag_of_Pennsylvania.svg/3840px-Flag_of_Pennsylvania.svg.png",
  fact: "",
  adopted: "June 13, 1907"
},
RI: {
  name: "Rhode Island",
  flag: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f3/Flag_of_Rhode_Island.svg/1920px-Flag_of_Rhode_Island.svg.png",
  fact: "",
  adopted: "November 1, 1897"
},
SC: {
  name: "South Carolina",
  flag: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/69/Flag_of_South_Carolina.svg/3840px-Flag_of_South_Carolina.svg.png",
  fact: "",
  adopted: "January 28, 1861"
},
SD: {
  name: "South Dakota",
  flag: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/Flag_of_South_Dakota.svg/3840px-Flag_of_South_Dakota.svg.png",
  fact: "",
  adopted: "November 9, 1992"
},
TN: {
  name: "Tennessee",
  flag: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/Flag_of_Tennessee.svg/3840px-Flag_of_Tennessee.svg.png",
  fact: "",
  adopted: "April 17, 1905"
},
TX: {
  name: "Texas",
  flag: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f7/Flag_of_Texas.svg/3840px-Flag_of_Texas.svg.png",
  fact: "",
  adopted: "January 25, 1839"
},
UT: {
  name: "Utah",
  flag: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f6/Flag_of_Utah.svg/3840px-Flag_of_Utah.svg.png",
  fact: "",
  adopted: "March 9, 2024"
},
VT: {
  name: "Vermont",
  flag: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/49/Flag_of_Vermont.svg/3840px-Flag_of_Vermont.svg.png",
  fact: "",
  adopted: "June 1, 1923"
},
VA: {
  name: "Virginia",
  flag: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/47/Flag_of_Virginia.svg/3840px-Flag_of_Virginia.svg.png",
  fact: "",
  adopted: "March 28, 1912"
},
WA: {
  name: "Washington",
  flag: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/54/Flag_of_Washington.svg/3840px-Flag_of_Washington.svg.png",
  fact: "",
  adopted: "March 5, 1923"
},
WV: {
  name: "West Virginia",
  flag: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/22/Flag_of_West_Virginia.svg/3840px-Flag_of_West_Virginia.svg.png",
  fact: "",
  adopted: "March 7, 1929"
},
WI: {
  name: "Wisconsin",
  flag: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/22/Flag_of_Wisconsin.svg/3840px-Flag_of_Wisconsin.svg.png",
  fact: "",
  adopted: "May 1, 1981"
},
WY: {
  name: "Wyoming",
  flag: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bc/Flag_of_Wyoming.svg/3840px-Flag_of_Wyoming.svg.png",
  fact: "",
  adopted: "January 31, 1917"
}

};

const stateFacts = {

AL: "Alabama’s flag features a crimson St. Andrew’s cross on a white field, a simple saltire design adopted in 1895 and influenced by 19th-century flag traditions. Its bold, minimal design makes it one of the most recognizable and visually distinct state flags.",
AK: "Alaska’s flag shows the Big Dipper and the North Star on a blue field, symbolizing the state’s northern location and future. The constellation represents strength, while the North Star signifies Alaska’s place as the northernmost U.S. state.",
AZ: "Arizona’s flag features red and yellow rays representing Spanish heritage and Western sunsets, with a copper star symbolizing the state’s mining industry. The blue lower half represents liberty and the Colorado River.",
AR: "Arkansas’s flag features a diamond symbolizing its status as the only U.S. diamond producer, surrounded by stars representing its admission as the 25th state. Additional stars reflect its historical relationships with both the United States and the Confederacy.",
CA: "California’s flag features a grizzly bear symbolizing strength and independence, along with a red star referencing the Bear Flag Revolt of 1846. The design reflects California’s brief period as an independent republic.",
CO: "Colorado’s flag features a red 'C' filled with gold, representing sunshine and the state’s mining heritage. The blue and white stripes symbolize clear skies and snow-capped mountains.",
CT: "Connecticut’s flag features three grapevines representing the state’s early settlements, with a Latin motto meaning 'He who transplanted still sustains.' The imagery reflects growth, resilience, and continuity.",
DE: "Delaware’s flag features a diamond shape representing its nickname, 'The Diamond State,' set on a colonial blue field. The date commemorates Delaware as the first state to ratify the U.S. Constitution.",
FL: "Florida’s flag features a red saltire inspired by Spanish influence, placed on a white field. The central seal depicts the state’s natural environment and Indigenous heritage.",
GA: "Georgia’s flag consists of three horizontal stripes and a canton displaying the state seal, symbolizing the principles of wisdom, justice, and moderation. Since Mississippi adopted a new flag in 2020, Georgia’s design is among the few remaining state flags that retain elements associated with the Confederacy.",
HI: "Hawaii’s flag uniquely includes the Union Jack, reflecting historical ties to Britain, alongside stripes representing the eight main islands. It is the only U.S. state flag to incorporate a foreign national flag.",
ID: "Idaho’s flag features the state seal on a blue field, symbolizing liberty and justice. The imagery highlights agriculture, mining, and natural resources central to the state’s economy.",
IL: "Illinois’s flag displays the state seal with a bald eagle holding a banner reading 'State Sovereignty, National Union.' The design reflects the balance between state independence and federal unity.",
IN: "Indiana’s flag features a torch symbolizing liberty and enlightenment, surrounded by stars representing the original states and Indiana’s place as the 19th. The rays indicate the spread of knowledge.",
IA: "Iowa’s flag features vertical stripes inspired by the French tricolor, reflecting its colonial history. The eagle carries a banner with the state motto emphasizing liberty and unity.",
KS: "Kansas’s flag features the state seal, which depicts pioneer life, westward expansion, and agriculture. Sunflowers, the state flower, represent the region’s natural beauty.",
KY: "Kentucky’s flag shows two figures embracing, symbolizing unity and friendship. The state motto reinforces the idea of collective strength and cooperation.",
LA: "Louisiana’s flag features a pelican feeding its young, symbolizing sacrifice and care. This imagery reflects the state’s motto emphasizing union and responsibility.",
ME: "Maine’s flag displays the state coat of arms, including a moose and pine tree representing the state’s wilderness and natural resources. The Latin motto translates to 'I direct.'",
MD: "Maryland’s flag combines the heraldic designs of the Calvert and Crossland families. Its distinctive pattern reflects the state’s colonial origins and is one of the most unique U.S. flag designs.",
MA: "Massachusetts’s flag features a Native American figure and a raised arm with a sword, symbolizing peace under law but readiness to defend liberty. The Latin motto reflects the pursuit of freedom.",
MI: "Michigan’s flag includes elk and moose symbolizing strength, alongside a bald eagle representing the United States. The Latin motto emphasizes defense of rights and liberty.",
MN: "Minnesota’s flag features imagery representing agriculture, industry, and Native American heritage. The design reflects the state’s historical identity and evolving symbolism.",
MS: "Mississippi’s flag features a magnolia blossom symbolizing hospitality and resilience, surrounded by stars representing unity. The current design was adopted in 2021 following a statewide vote.",
MO: "Missouri’s flag features two bears symbolizing strength and bravery, with a crescent moon representing growth and potential. The design reflects both resilience and expansion.",
MT: "Montana’s flag features the state seal depicting mining, agriculture, and natural landscapes. The imagery reflects the state’s economic foundations and natural resources.",
NE: "Nebraska’s flag displays the state seal illustrating agriculture, transportation, and settlement. It highlights the state’s role in westward expansion.",
NV: "Nevada’s flag includes a silver star symbolizing its nickname, 'The Silver State,' and sagebrush representing its desert landscape. The design reflects both natural and economic identity.",
NH: "New Hampshire’s flag features a ship symbolizing the state’s shipbuilding history, surrounded by a laurel wreath representing honor. The design reflects both industry and achievement.",
NJ: "New Jersey’s flag features the state coat of arms on a buff-colored field, reflecting Revolutionary War uniforms. The imagery symbolizes agriculture and liberty.",
NM: "New Mexico’s flag features a red Zia sun symbol on a yellow field, reflecting Native American heritage. The symbol represents harmony and the four directions of life.",
NY: "New York’s flag features the state coat of arms, including figures representing liberty and justice, with a rising sun symbolizing a new beginning. The imagery reflects both governance and optimism for the future.",
NC: "North Carolina’s flag includes dates marking key events in state history, emphasizing independence and resistance. The design highlights the state’s early role in American history.",
ND: "North Dakota’s flag features an eagle holding arrows and an olive branch, symbolizing both war and peace. The design reflects national unity and strength.",
OH: "Ohio’s flag is uniquely shaped as a swallowtail burgee and features a circular emblem representing the state’s name. The stars symbolize Ohio’s status as the 17th state.",
OK: "Oklahoma’s flag features a Native American shield symbolizing protection and peace, crossed with a pipe and olive branch representing unity. The design reflects cultural cooperation.",
OR: "Oregon’s flag features the state seal on the front and a beaver on the reverse, symbolizing the state animal. It is the only U.S. state flag with different designs on each side.",
PA: "Pennsylvania’s flag displays the state coat of arms, symbolizing strength, commerce, and agriculture. The imagery reflects the state’s economic foundations.",
RI: "Rhode Island’s flag features an anchor symbolizing hope, surrounded by stars representing the original colonies. The motto reinforces this theme of optimism.",
SC: "South Carolina’s flag features a palmetto tree and crescent, symbolizing defense during the Revolutionary War. Its simple design is one of the most recognizable state flags.",
SD: "South Dakota’s flag features the state seal surrounded by a sunburst, symbolizing its nickname as the 'Sunshine State.' The imagery reflects natural beauty and growth.",
TN: "Tennessee’s flag features three stars representing the state’s three Grand Divisions, enclosed in a circle symbolizing unity. The design emphasizes regional identity and cohesion.",
TX: "Texas’s flag features a single white star symbolizing independence and unity. The colors represent bravery, purity, and loyalty, reinforcing its nickname as the 'Lone Star State.'",
UT: "Utah’s flag features a beehive symbolizing industry and perseverance, along with sego lilies representing peace. The design reflects the state’s founding values.",
VT: "Vermont’s flag features the state coat of arms, including a pine tree symbolizing natural resources. The imagery reflects rural heritage and environmental identity.",
VA: "Virginia’s flag features Virtus standing over tyranny, symbolizing victory over oppression. The motto translates to 'Thus always to tyrants.'",
WA: "Washington’s flag features a portrait of George Washington on a green field, representing the state’s natural environment. It is the only U.S. state flag to feature a U.S. president.",
WV: "West Virginia’s flag features the state seal framed by laurel wreaths, symbolizing honor and achievement. The imagery reflects independence and natural beauty.",
WI: "Wisconsin’s flag features the state coat of arms, symbolizing labor and industry, including agriculture, mining, and navigation. The design reflects economic diversity.",
WY: "Wyoming’s flag features a bison symbolizing wildlife and frontier heritage, with the state seal representing governance. The design reflects both nature and authority."

};

Object.keys(stateFacts).forEach(key => {
  if (stateData[key]) {
    stateData[key].fact = stateFacts[key];
  }
});

document.querySelectorAll("svg path[id]").forEach(state => {
  state.addEventListener("click", () => {
  document.querySelectorAll("svg path[id]").forEach(s => {
    s.classList.remove("active");
  });

    state.classList.add("active");

    const id = state.id;
    const data = stateData[id];

    const stateTitle = document.getElementById("stateTitle");
    const stateSubtitle = document.getElementById("stateSubtitle");
    const stateFact = document.getElementById("stateFact");
    const stateFlag = document.getElementById("stateFlag");
    
    panel.classList.add("fade");
    
 setTimeout(() => {

    if (data) {
      stateTitle.innerText = `The Flag of ${data.name}`;
      stateSubtitle.innerText = data.adopted ? `(Adopted ${data.adopted})` : "";
      stateFact.innerText = data.fact;

      stateFlag.src = data.flag;
      stateFlag.alt = `${data.name} flag`;
      stateFlag.style.display = "block";
    }

    // 👇 AND THIS
    panel.classList.remove("fade");

  }, 120);
});
});

const svg = document.querySelector("svg");

svg.addEventListener("click", (e) => {
  if (e.target.tagName !== "path") {
    
    document.querySelectorAll("svg path").forEach(s => {
      s.classList.remove("active");
    });

    resetPanel();
  }
});

 resetPanel();