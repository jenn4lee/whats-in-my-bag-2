// Every object in the bag: where it sits (x, y, w, rot) and what it says (info).
const ITEMS = [
  {
    "id": "dryshampoo",
    "name": "TRAVEL SIZE DRY SHAMPOO",
    "img": "img/dryshampoo_img.png",
    "x": 12,
    "y": 60,
    "w": 5,
    "rot": -20,
    "info": [
      [
        "PURPOSE",
        "Making hair look less greasy"
      ],
      [
        "DESCRIPTIONS",
        "MONDAY, small, pink, subtle gardenia scent"
      ],
      [
        "FREQUENCY OF USE AND FOR WHY",
        "Use very often to freshen up my hair everyday, also gives me a lot of volume"
      ],
      [
        "WHERE IT WAS BOUGHT",
        "I have a monthly subscription on Amazon."
      ],
      [
        "WHY I CARRY IT",
        "Sometimes when I freshen up throughout the day I like to spray some in my hair to make it look fresh and voluminous."
      ],
      [
        "MEMORY",
        "I ran through the travel size bottle in two days when I was in Colorado (mind you I had freshly washed hair everyday) and my Mom says I'm a \"dry shampoo addict\"."
      ]
    ]
  },
  {
    "id": "toys",
    "name": "TOKI UNICORN DUO SET TOYS",
    "img": "img/toys_img.png",
    "x": 29,
    "y": 60,
    "w": 15,
    "rot": 15,
    "info": [
      [
        "PURPOSE",
        "Special reminder"
      ],
      [
        "DESCRIPTIONS",
        "Small, two, pastel, cute, fairly new"
      ],
      [
        "FREQUENCY OF USE AND FOR WHY",
        "No use"
      ],
      [
        "WHERE IT WAS BOUGHT",
        "Bought it at Blick."
      ],
      [
        "WHY I CARRY IT",
        "I carry it in my bag because I like have it as a reminder of Senna and me I think it’s super cute."
      ],
      [
        "MEMORY",
        "A memory I have is when we first opened the blind box for these and we realized one was a boy because no eyelashes so I had to paint eyelashes on it."
      ]
    ]
  },
  {
    "id": "lipbalm",
    "name": "LIP BALM",
    "img": "img/lipbalm_img.png",
    "x": 47,
    "y": 58,
    "w": 10,
    "rot": 10,
    "info": [
      [
        "PURPOSE",
        "Hydrating and glossing lips"
      ],
      [
        "DESCRIPTIONS",
        "Olehenriksen, pink, Peptide Lip Treatment, strawberry"
      ],
      [
        "FREQUENCY OF USE AND FOR WHY",
        "Use very very often to hydrate and gloss my lips."
      ],
      [
        "WHERE IT WAS BOUGHT",
        "I got it at Sephora in Union Square NYC."
      ],
      [
        "WHY I CARRY IT",
        "I carry it in my bag because I need to hydrate my lips throughout the day."
      ],
      [
        "MEMORY",
        "A memory I have is when I brought it to the beach and it turned into like pure liquid and spilled all over."
      ]
    ]
  },
  {
    "id": "bandaid",
    "name": "BAND-AIDS",
    "img": "img/bandaid_img.png",
    "x": 64,
    "y": 61,
    "w": 10,
    "rot": 15,
    "info": [
      [
        "PURPOSE",
        "Protecting my skin"
      ],
      [
        "DESCRIPTIONS",
        "Nexcare, cushioned, waterproof, tan, multiple sizes"
      ],
      [
        "FREQUENCY OF USE AND FOR WHY",
        "Use very often to protect my feet from getting blisters."
      ],
      [
        "WHERE IT WAS BOUGHT",
        "I got it at the CVS next to Kerrey Hall."
      ],
      [
        "WHY I CARRY IT",
        "I carry it in my bag because I usually wear not the comfiest shoes that give me blisters as I walk."
      ],
      [
        "MEMORY",
        "A memory I have when I wore my Isabel Marant boots and my feet were in so much pain from like 10 blisters and I put them on and made it so easy to walk it was life changing."
      ]
    ]
  },
  {
    "id": "lipliner",
    "name": "LIP LINER",
    "img": "img/lipliner_img.png",
    "x": 78,
    "y": 57,
    "w": 3.4,
    "rot": 67,
    "info": [
      [
        "PURPOSE",
        "Lining lips"
      ],
      [
        "DESCRIPTIONS",
        "NYX mauve, small and skinny, used."
      ],
      [
        "FREQUENCY OF USE AND FOR WHY",
        "Use very very often to line my lips"
      ],
      [
        "WHERE IT WAS BOUGHT",
        "I got it at Target"
      ],
      [
        "WHY I CARRY IT",
        "I carry it in my bag because I have to touch up my lips throughout the day."
      ],
      [
        "MEMORY",
        "A memory I have is discovering my roommate Senna and I use this same lip liner like our holy grail."
      ]
    ]
  },
  {
    "id": "passport",
    "name": "PASSPORT",
    "img": "img/passport_img.png",
    "x": 11,
    "y": 77,
    "w": 9,
    "rot": -40,
    "info": [
      [
        "PURPOSE",
        "Showing identification"
      ],
      [
        "DESCRIPTIONS",
        "Navy, small, hard, important"
      ],
      [
        "FREQUENCY OF USE AND FOR WHY",
        "Use every now and then to show my identification"
      ],
      [
        "WHERE IT WAS BOUGHT",
        "I got it from the government? I am not sure."
      ],
      [
        "WHY I CARRY IT",
        "I carry it in my bag because I don’t have a driver’s license or state issued ID so when I need to show identification I only have my passport."
      ],
      [
        "MEMORY",
        "A memory I have is when I took the picture in like freshman year of high school I couldn’t stop laughing and I got in trouble."
      ]
    ]
  },
  {
    "id": "earphones",
    "name": "EARPHONES",
    "img": "img/earphones_img.png",
    "x": 28,
    "y": 77,
    "w": 13,
    "rot": 0,
    "info": [
      [
        "PURPOSE",
        "Listening to music"
      ],
      [
        "DESCRIPTIONS",
        "Apple, old, white."
      ],
      [
        "FREQUENCY OF USE AND FOR WHY",
        "Use very very often to listen to music."
      ],
      [
        "WHERE IT WAS BOUGHT",
        "My mom gave me them because she said AirPods are “bad for you.”"
      ],
      [
        "WHY I CARRY IT",
        "I carry it in my bag because I like to listen to music and I don’t wanna play my music out loud."
      ],
      [
        "MEMORY",
        "A memory I have is how in high school I would blast my music really loud and everyone would always tell me they could hear my music through the outside of my headphones."
      ]
    ]
  },
  {
    "id": "knife",
    "name": "POCKET KNIFE",
    "img": "img/knife_img.png",
    "x": 50,
    "y": 76,
    "w": 18,
    "rot": 8,
    "info": [
      [
        "PURPOSE",
        "Self defense"
      ],
      [
        "DESCRIPTIONS",
        "Small, silver, new"
      ],
      [
        "FREQUENCY OF USE AND FOR WHY",
        "Don’t use often, but would use for self defense purposes."
      ],
      [
        "WHERE IT WAS BOUGHT",
        "I got it at a church flea market from this man."
      ],
      [
        "WHY I CARRY IT",
        "I carry it because I need to be able to defend myself when someone tries to hurt me."
      ],
      [
        "MEMORY",
        "A memory I have is when I first got it I pointed it at my friends neck and pretended to kill him."
      ]
    ]
  },
  {
    "id": "glasses",
    "name": "SUNGLASSES",
    "img": "img/glasses_img.png",
    "x": 74,
    "y": 76,
    "w": 16,
    "rot": -30,
    "info": [
      [
        "PURPOSE",
        "Protecting eyes from sun"
      ],
      [
        "DESCRIPTIONS",
        "Black, plastic, cheap"
      ],
      [
        "FREQUENCY OF USE AND FOR WHY",
        "Use very often to protect my eyes when it's really sunny out."
      ],
      [
        "WHERE IT WAS BOUGHT",
        "I ordered them on Amazon."
      ],
      [
        "WHY I CARRY IT",
        "I carry it in my bag because sometimes when I am outside I will want to put on sunglasses if its brigh outside."
      ],
      [
        "MEMORY",
        "A memory I have is that I've lost them twice now and had to reorder, first on the airplane and second at the John Summit festival."
      ]
    ]
  },
  {
    "id": "wallet",
    "name": "WALLET",
    "img": "img/wallet_img.png",
    "x": 17,
    "y": 91,
    "w": 14,
    "rot": -15,
    "info": [
      [
        "PURPOSE",
        "Carrying around cards/cash"
      ],
      [
        "DESCRIPTIONS",
        "Chanel, black, leather, small, vintage"
      ],
      [
        "FREQUENCY OF USE AND FOR WHY",
        "Use very very often to hold all my cards and IDs"
      ],
      [
        "WHERE IT WAS BOUGHT",
        "My mom gifted it to me."
      ],
      [
        "WHY I CARRY IT",
        "I carry it in my bag because it helps organizing my cards/IDs."
      ],
      [
        "MEMORY",
        "memory I have is when I thought I lost it in my Uber and paid 20 dollars for the Uber to come back and me and the driver searched the whole car for like 10 minutes to realize it was in my pocket the whole time."
      ]
    ]
  },
  {
    "id": "hairclip",
    "name": "HAIR CLIP",
    "img": "img/hairclip_img.png",
    "x": 39,
    "y": 91,
    "w": 11,
    "rot": -15,
    "info": [
      [
        "PURPOSE",
        "Putting hair up"
      ],
      [
        "DESCRIPTIONS",
        "Black, plastic, small"
      ],
      [
        "FREQUENCY OF USE AND FOR WHY",
        "Use very very often to put my hair up"
      ],
      [
        "WHERE IT WAS BOUGHT",
        "Unknown???"
      ],
      [
        "WHY I CARRY IT",
        "I carry it in my bag because sometimes I want to put my hair up and it is more comfortable and convenient than a hair tie."
      ],
      [
        "MEMORY",
        "A memory I have is when I first found it in my room and was so confused who’s it was and asked my whole family and friends and nobody knew."
      ]
    ]
  },
  {
    "id": "gum",
    "name": "GUM",
    "img": "img/gum_img.png",
    "x": 60,
    "y": 91,
    "w": 11,
    "rot": 10,
    "info": [
      [
        "PURPOSE",
        "Making breath smell good"
      ],
      [
        "DESCRIPTIONS",
        "Blue, small, mint, 5 gum"
      ],
      [
        "FREQUENCY OF USE AND FOR WHY",
        "Use somewhat often to freshen breath after eating something or when my mouth is bored"
      ],
      [
        "WHERE IT WAS BOUGHT",
        "I got it from CVS."
      ],
      [
        "WHY I CARRY IT",
        "I carry it in my bag because sometimes I need a piece to make my breath smell good or for when my mouth is bored."
      ],
      [
        "MEMORY",
        "A memory I have is when I accidentally took a nap with it in my mouth and I woke up and I swallowed it."
      ]
    ]
  }
];
