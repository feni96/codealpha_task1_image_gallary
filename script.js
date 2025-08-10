// Gallery data with real photos 
const galleryData = [
    // Nature
    {
        id: 1,
        src: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=400&q=80",
        title: "Majestic Mountains at Sunset",
        category: "nature"
    },
    {
        id: 2,
        src: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=400&q=80",
        title: "Mysterious Forest Path",
        category: "nature"
    },
    {
        id: 3,
        src: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=400&q=80",
        title: "Desert Landscape at Dawn",
        category: "nature"
    },
    {
        id: 4,
        src: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=400&q=80",
        title: "Tropical Beach Paradise",
        category: "nature"
    },
    {
        id: 5,
        src: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=400&q=80",
        title: "Snowy Mountain Peak",
        category: "nature"
    },
    {
        id: 6,
        src: "https://images.unsplash.com/photo-1501854140801-50d01698950b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=400&q=80",
        title: "Autumn Forest Colors",
        category: "nature"
    },
    {
        id: 7,
        src: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=400&q=80",
        title: "Morning Mist in the Valley",
        category: "nature"
    },
    {
        id: 8,
        src: "https://thumbs.dreamstime.com/b/yeh-hoo-waterfall-bali-located-indonesia-76765565.jpg",
        title: "Waterfall in the Jungle",
        category: "nature"
    },
    {
        id: 9,
        src: "https://images.unsplash.com/photo-1502657877623-f66bf489d236?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=400&q=80",
        title: "Northern Lights in the Arctic",
        category: "nature"
    },
    {
        id: 10,
        src: "https://static.wixstatic.com/media/3f55af_bffc2c343d7e42858c8b26dc8054c18c~mv2.jpg/v1/fill/w_2500,h_1666,al_c/3f55af_bffc2c343d7e42858c8b26dc8054c18c~mv2.jpg",
        title: "Canyon at Golden Hour",
        category: "nature"
    },
    {
        id: 11,
        src: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=400&q=80",
        title: "Lavender Fields in Bloom",
        category: "nature"
    },
    {
        id: 12,
        src: "https://images.rawpixel.com/image_social_landscape/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDIzLTExL3Jhd3BpeGVsX29mZmljZV8yM19waG90b19vZl9sYXZhX2FuZF92b2xjYW5vX2VtcHR5X3NwYWNlX2xhbmRzY19iZDVhM2YyNy02N2FjLTQxYjgtOGQ4OC1kMDhmY2UzMjg3OTFfMS5qcGc.jpg",
        title: "Volcanic Landscape",
        category: "nature"
    },
    {
        id: 13,
        src: "https://tse4.mm.bing.net/th/id/OIP.fVVhShiLZ-B6O44BymhsMAHaEJ?rs=1&pid=ImgDetMain&o=7&rm=3",
        title: "Coastal Cliffs at Sunset",
        category: "nature"
    },
    {
        id: 14,
        src: "https://i0.wp.com/thewanderbug.com/wp-content/uploads/2019/04/Cherry-Blossoms-Central-Park_15.jpg?fit=600%2C902&ssl=1",
        title: "Spring Blossoms in the Park",
        category: "nature"
    },
    {
        id: 15,
        src: "https://www.beinharimtours.com/wwwroot/uploads/places/123/5caaf7fd-03bb-465f-ba5b-db889d47c23b.jpg",
        title: "Cave with Stalactites",
        category: "nature"
    },
    {
        id: 16,
        src: "https://i1.wp.com/www.internetgeography.net/wp-content/uploads/2017/11/Rainforest-Under-canopy.jpeg?resize=1030%2C687&ssl=1",
        title: "Tropical Rainforest Canopy",
        category: "nature"
    },
    {
        id: 17,
        src: "https://www.creativefabrica.com/wp-content/uploads/2022/12/30/Foggy-Mountain-Morning-with-Trees-Graphics-55375505-1.jpg",
        title: "Foggy Mountain Morning",
        category: "nature"
    },
    {
        id: 18,
        src: "https://www.goodfreephotos.com/albums/bahamas/sunset-over-the-ocean-waters-under-clouds-in-the-bahamas.jpg",
        title: "Sunset over the Ocean",
        category: "nature"
    },
    {
        id: 19,
        src: "https://images.fineartamerica.com/images/artworkimages/mediumlarge/1/reflection-at-alpine-lake-jeongrae-cho.jpg",
        title: "Alpine Lake Reflection",
        category: "nature"
    },
    {
        id: 20,
        src: "https://th.bing.com/th/id/R.091fb2129cc18e7f1e68dc4410d7f24d?rik=HBRIxghhCA47bw&riu=http%3a%2f%2fwallpapercave.com%2fwp%2fmATtmGU.jpg&ehk=HE%2fxna6BwdkkAsNCA%2bKIHKAzdzIbFGgAQ0Xob7U7yoc%3d&risl=&pid=ImgRaw&r=0",
        title: "Redwood Forest Giants",
        category: "nature"
    },

    // City
    {
        id: 21,
        src: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=400&q=80",
        title: "City Lights at Night",
        category: "city"
    },
    {
        id: 22,
        src: "https://images.unsplash.com/photo-1484154218962-a197022b5858?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=400&q=80",
        title: "Modern Architecture Design",
        category: "city"
    },
    {
        id: 23,
        src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=400&q=80",
        title: "City Skyline Reflection",
        category: "city"
    },
    {
        id: 24,
        src: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=400&q=80",
        title: "Urban Street Art",
        category: "city"
    },
    {
        id: 25,
        src: "https://i.pinimg.com/originals/80/c5/71/80c57185a454d4ac974f4f98eb55771b.jpg",
        title: "Historic City Center",
        category: "city"
    },
    {
        id: 26,
        src: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=400&q=80",
        title: "Modern Skyscrapers",
        category: "city"
    },
    {
        id: 27,
        src: "https://burst.shopifycdn.com/photos/city-bridge-at-dusk.jpg?width=925&format=pjpg&exif=0&iptc=0",
        title: "City Bridge at Dusk",
        category: "city"
    },
    {
        id: 28,
        src: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=400&q=80",
        title: "Urban Park in the City",
        category: "city"
    },
    {
        id: 29,
        src: "https://chinamarketadvisor.com/wp-content/uploads/Image-by-Andy-Leung-from-Pixabay-L.jpg",
        title: "City Market Street",
        category: "city"
    },
    {
        id: 30,
        src: "https://img.freepik.com/premium-photo/historic-train-station-with-old-locomotive_762026-89684.jpg",
        title: "Historic Train Station",
        category: "city"
    },
    {
        id: 31,
        src: "https://tse2.mm.bing.net/th/id/OIP.YzG6VqGNjUH7XgV_KbxYvwHaHa?rs=1&pid=ImgDetMain&o=7&rm=3",
        title: "City Harbor at Night",
        category: "city"
    },
    {
      
        id: 33,
        src: "https://tse2.mm.bing.net/th/id/OIP.9eZrQefUylYNSYY30avgTQHaEK?rs=1&pid=ImgDetMain&o=7&rm=3",
        title: "City Library Interior",
        category: "city"
    },
    {
        id: 34,
        src: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=400&q=80",
        title: "Urban Rooftop Garden",
        category: "city"
    },
    {
        id: 35,
        src: "https://tse3.mm.bing.net/th/id/OIP.3snMrLreHiq4RLl9JbPSmQHaE8?rs=1&pid=ImgDetMain&o=7&rm=3",
        title: "City Street at Rainy Night",
        category: "city"
    },
    {
        id: 36,
        src: "https://images.unsplash.com/photo-1553877522-43269d4ea984?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=400&q=80",
        title: "Modern Airport Terminal",
        category: "city"
    },
    {
        id: 37,
        src: "https://th.bing.com/th/id/R.ddb6cf454ae170d26cd8def492508ba0?rik=Nw%2bdiMPt1jTz4A&riu=http%3a%2f%2fwww.e-architect.co.uk%2fimages%2fjpgs%2fmanchester%2fmanchester_stadium_aa221008_cdennisgilbertview1.jpg&ehk=XeB%2fMx3RUXRe5d163Y6EdsGlKj91cocVPLNdhTs8ysI%3d&risl=&pid=ImgRaw&r=0",
        title: "City Sports Stadium",
        category: "city"
    },
    {
        id: 38,
        src: "https://images.pexels.com/photos/12331209/pexels-photo-12331209.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
        title: "City Museum Exterior",
        category: "city"
    },
    {
        id: 39,
        src: "https://wallpapers.com/images/hd/theater-night-city-qcvdq11h1dpc3rkh.jpg",
        title: "City Theater at Night",
        category: "city"
    },
    
    // Animals
    {
        id: 81,
        src: "https://images.unsplash.com/photo-1546182990-dffeafbe841d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=400&q=80",
        title: "Lion in the Savanna",
        category: "animals"
    },
    {
        id: 82,
        src: "https://th.bing.com/th/id/R.3cbed02ec04fd6c909e659bac439741b?rik=gK0OkJDhaLtu8A&pid=ImgRaw&r=0",
        title: "Elephant Family",
        category: "animals"
    },
    {
        id: 83,
        src: "https://th.bing.com/th/id/R.270efce71a51889e2f50df7d77295deb?rik=7NoDfggYE4zh0A&pid=ImgRaw&r=0",
        title: "Giraffe at Sunset",
        category: "animals"
    },
    {
        id: 84,
        src: "https://i.pinimg.com/736x/82/dc/34/82dc3467b3a0d7834c0013b18b2a3d20--bear-pictures-so-sad.jpg",
        title: "Polar Bear in Snow",
        category: "animals"
    },
    {
        id: 85,
        src: "https://th.bing.com/th/id/R.2fe750ea794feb00611729a8f2948a4c?rik=QN7v12ZjE0Juog&pid=ImgRaw&r=0",
        title: "Dolphin Jumping",
        category: "animals"
    },
    {
        id: 86,
        src: "https://themindsjournal.com/wp-content/uploads/2025/07/owl-at-night.jpg",
        title: "Owl at Night",
        category: "animals"
    },
    {
        id: 87,
        src: "https://th.bing.com/th/id/R.e50760e238d3119c67799e8d17472ccc?rik=OrOjWCmBUUDiWQ&riu=http%3a%2f%2fwww.publicdomainpictures.net%2fpictures%2f30000%2fvelka%2fbutterfly-on-flower-1352413069NbX.jpg&ehk=x8hioTRzUWmB7ImzFSeNd543g98m99%2fq2DH2Lj4Mh90%3d&risl=&pid=ImgRaw&r=0",
        title: "Butterfly on Flower",
        category: "animals"
    },
    {
        id: 88,
        src: "https://tse4.mm.bing.net/th/id/OIP.L9kegXqhcHjNyunP8ngsJAHaE8?rs=1&pid=ImgDetMain&o=7&rm=3",
        title: "Penguin Colony",
        category: "animals"
    },
    {
        id: 89,
        src: "https://images.fineartamerica.com/images/artworkimages/mediumlarge/2/three-horses-running-on-a-field-at-a-juliejj.jpg",
        title: "Horse in Field",
        category: "animals"
    },
    {
        id: 90,
        src: "https://www.thoughtco.com/thmb/P4Lm_rDSCLJ_Ha6Aa9DjRGL4LDw=/768x0/filters:no_upscale():max_bytes(150000):strip_icc()/front-view-of-a-female-cheetah--acinonyx-jubatus--running-73553651-5c62c0a2c9e77c0001566d2a.jpg",
        title: "Cheetah Running",
        category: "animals"
    },
    {
        id: 91,
        src: "https://www.publicdomainpictures.net/pictures/600000/velka/tiger-im-dschungel-1711010462Uqw.jpg",
        title: "Tiger in Jungle",
        category: "animals"
    },
    {
        id: 92,
        src: "https://th.bing.com/th/id/R.c10ead487611d8acfa1973e2701f7584?rik=y%2bu2LbBfV6X0Og&pid=ImgRaw&r=0",
        title: "Zebra Herd",
        category: "animals"
    },
    {
        id: 93,
        src: "https://i.ytimg.com/vi/PjjIQvjZ1Qc/maxresdefault.jpg",
        title: "Lion Cub Playing",
        category: "animals"
    },
    {
        id: 94,
        src: "https://tse1.explicit.bing.net/th/id/OIP.S4roqLkO7soJ9PswKTr8lgHaE8?rs=1&pid=ImgDetMain&o=7&rm=3",
        title: "Baby Elephant",
        category: "animals"
    },
    {
        id: 96,
        src: "https://tse1.mm.bing.net/th/id/OIP.1HgWW9XLMbrzasPY-ydt_wHaE3?rs=1&pid=ImgDetMain&o=7&rm=3",
        title: "Polar Bear Cubs",
        category: "animals"
    },
    {
        id: 97,
        src: "https://tse3.mm.bing.net/th/id/OIP.y_eaRMKDrHQH_FcNEHmP-AHaE7?rs=1&pid=ImgDetMain&o=7&rm=3",
        title: "Dolphin Family",
        category: "animals"
    },
    {
        id: 99,
        src: "https://backyardfanatics.com/wp-content/uploads/2023/12/DALL%C2%B7E-2023-12-17-10.09.50-A-picturesque-backyard-butterfly-garden-featuring-a-variety-of-colorful-flowers-like-lavender-coneflowers-and-milkweed-with-butterflies-fluttering.png",
        title: "Butterfly Garden",
        category: "animals"
    },
    {
        id: 100,
        src: "https://tse2.mm.bing.net/th/id/OIP.8k-R7C4sTXN6Y9fv06kfawHaFj?rs=1&pid=ImgDetMain&o=7&rm=3",
        title: "Penguin Chicks",
        category: "animals"
    },

    // Food
    {
        id: 101,
        src: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=400&q=80",
        title: "Gourmet Restaurant Dish",
        category: "food"
    },
    {
        id: 102,
        src: "https://images.unsplash.com/photo-1509440159596-0249088772ff?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=400&q=80",
        title: "Freshly Baked Bread",
        category: "food"
    },
    {
        id: 103,
        src: "https://images.unsplash.com/photo-1513104890138-7c749659a591?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=400&q=80",
        title: "Pizza with Fresh Ingredients",
        category: "food"
    },
    {
        id: 104,
        src: "https://tse4.mm.bing.net/th/id/OIP.k1ynE8x2Vsj6Dy3DP7ttBwHaE8?rs=1&pid=ImgDetMain&o=7&rm=3",
        title: "Sushi Platter",
        category: "food"
    },
    {
        id: 105,
        src: "https://img.freepik.com/premium-photo/fruit-salad-glass-bowl-black-background-selective-focus_921026-13344.jpg",
        title: "Colorful Fruit Bowl",
        category: "food"
    },
    {
        id: 106,
        src: "https://images.eatsmarter.com/sites/default/files/styles/1024x768/public/steak-fillet-with-vegetables-595816.jpg",
        title: "Steak with Vegetables",
        category: "food"
    },
    {
        id: 107,
        src: "https://tse3.mm.bing.net/th/id/OIP.Z8gtyU91w7O1WkHeBIBD6gHaHa?rs=1&pid=ImgDetMain&o=7&rm=3",
        title: "Pasta with Seafood",
        category: "food"
    },
    {
        id: 108,
        src: "https://www.cookingclassy.com/wp-content/uploads/2022/04/easy-chocolate-cake-3-1024x1536.jpg",
        title: "Chocolate Cake Dessert",
        category: "food"
    },
    {
        id: 109,
        src: "https://th.bing.com/th/id/R.775507af8dd70d90c221dfb7bbe596e5?rik=gz24zwzheb4zuQ&pid=ImgRaw&r=0",
        title: "Fresh Vegetables Market",
        category: "food"
    },
    {
        id: 110,
        src: "https://tse4.mm.bing.net/th/id/OIP.7ZkHyF05P2knUn4oMzKeLgHaHa?rs=1&pid=ImgDetMain&o=7&rm=3",
        title: "Coffee with Artistic Foam",
        category: "food"
    },
    {
        id: 111,
        src: "https://images.unsplash.com/photo-1551782450-a2132b4ba21d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=400&q=80",
        title: "Gourmet Burger",
        category: "food"
    },
    {
        id: 112,
        src: "https://img.freepik.com/premium-photo/colorful-salad-bowl_497783-741.jpg",
        title: "Colorful Salad Bowl",
        category: "food"
    },
    {
        id: 113,
        src: "https://tse4.mm.bing.net/th/id/OIP.hYRHA9klHLOHLitv0n675QHaE2?rs=1&pid=ImgDetMain&o=7&rm=3",
        title: "Breakfast with Pancakes",
        category: "food"
    },
    {
        id: 114,
        src: "https://static.vecteezy.com/system/resources/thumbnails/025/010/998/small_2x/chili-vegetable-tomato-fresh-mexican-sauce-pepper-taco-food-meal-generative-ai-photo.jpg",
        title: "Tacos with Fresh Ingredients",
        category: "food"
    },
    {
        id: 115,
        src: "https://burst.shopifycdn.com/photos/grilled-seafood-platter.jpg?width=925&format=pjpg&exif=0&iptc=0",
        title: "Grilled Seafood Platter",
        category: "food"
    },
    {
        id: 116,
        src: "https://tse3.mm.bing.net/th/id/OIP.fV9-6qjsJhV1QMPoFKoH9AHaHa?w=1200&h=1200&rs=1&pid=ImgDetMain&o=7&rm=3",
        title: "Cheese Platter",
        category: "food"
    },
    {
        id: 117,
        src: "https://www.aberdeenskitchen.com/wp-content/uploads/2019/11/Herb-Garlic-Butter-Roasted-Turkey-1-FI-1200-360x542.jpg",
        title: "Roast Chicken Dinner",
        category: "food"
    },
    {
        id: 119,
        src: "https://tse3.mm.bing.net/th/id/OIP.N4UB3aShAVKK41-BAurwAAHaE8?rs=1&pid=ImgDetMain&o=7&rm=3",
        title: "Sushi Rolls Assortment",
        category: "food"
    },
    {
        id: 120,
        src: "https://tse2.mm.bing.net/th/id/OIP.1ByvryVz1p94yH-HUtxKLQHaEK?rs=1&pid=ImgDetMain&o=7&rm=3",
        title: "Organic Produce",
        category: "food"
    }
];

// DOM elements
const gallery = document.getElementById('gallery');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.querySelector('.lightbox-content img');
const lightboxCaption = document.querySelector('.lightbox-caption');
const closeBtn = document.querySelector('.close-btn');
const prevBtn = document.querySelector('.prev-btn');
const nextBtn = document.querySelector('.next-btn');
const filterBtns = document.querySelectorAll('.filter-btn');
const filterOptions = document.querySelectorAll('.filter-option');
const themeToggle = document.getElementById('themeToggle');

// Current image index
let currentImageIndex = 0;
let filteredImages = [...galleryData];
let currentFilter = 'all';
let currentEffect = 'normal';
let currentTheme = 'light';

// Initialize gallery
function initGallery() {
    // Check user preference
    const savedTheme = localStorage.getItem('theme') || 'light';
    setTheme(savedTheme);
    
    renderGallery();
    setupEventListeners();
}

// Render gallery based on current filter
function renderGallery() {
    gallery.innerHTML = '';
    
    filteredImages.forEach(item => {
        const galleryItem = document.createElement('div');
        galleryItem.className = `gallery-item ${currentEffect !== 'normal' ? `filter-${currentEffect}` : ''}`;
        galleryItem.dataset.category = item.category;
        
        galleryItem.innerHTML = `
            <img src="${item.src}" alt="${item.title}" class="gallery-image">
            <div class="caption">${item.title}</div>
            <div class="category">${item.category.charAt(0).toUpperCase() + item.category.slice(1)}</div>
        `;
        
        // Add loading indicator
        const img = galleryItem.querySelector('img');
        img.onload = () => {
            img.classList.add('loaded');
        };
        
        galleryItem.addEventListener('click', () => openLightbox(item.id));
        gallery.appendChild(galleryItem);
    });
}

// Setup all event listeners
function setupEventListeners() {
    // Filter buttons
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentFilter = btn.dataset.filter;
            applyFilter();
        });
    });

    // Filter effects
    filterOptions.forEach(option => {
        option.addEventListener('click', () => {
            filterOptions.forEach(o => o.classList.remove('active'));
            option.classList.add('active');
            currentEffect = option.dataset.effect;
            renderGallery();
        });
    });

    // Theme toggle
    themeToggle.addEventListener('click', toggleTheme);

    // Lightbox controls
    closeBtn.addEventListener('click', closeLightbox);
    prevBtn.addEventListener('click', showPrevImage);
    nextBtn.addEventListener('click', showNextImage);

    // Close lightbox on click outside
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (lightbox.classList.contains('active')) {
            if (e.key === 'Escape') closeLightbox();
            if (e.key === 'ArrowLeft') showPrevImage();
            if (e.key === 'ArrowRight') showNextImage();
        }
    });
}

// Toggle between light and dark theme
function toggleTheme() {
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    
    // Save preference
    localStorage.setItem('theme', newTheme);
}

// Set the theme
function setTheme(theme) {
    currentTheme = theme;
    
    document.body.className = `${theme}-theme`;
    
    // Update toggle button
    const icon = themeToggle.querySelector('.theme-icon');
    const text = themeToggle.querySelector('.theme-text');
    
    if (theme === 'dark') {
        icon.textContent = '☀️';
        text.textContent = 'Light Mode';
    } else {
        icon.textContent = '🌙';
        text.textContent = 'Dark Mode';
    }
}

// Apply category filter
function applyFilter() {
    if (currentFilter === 'all') {
        filteredImages = [...galleryData];
    } else {
        filteredImages = galleryData.filter(item => item.category === currentFilter);
    }
    renderGallery();
}

// Open lightbox with specific image
function openLightbox(imageId) {
    const imageIndex = galleryData.findIndex(img => img.id === imageId);
    if (imageIndex !== -1) {
        currentImageIndex = imageIndex;
        updateLightbox();
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

// Close lightbox
function closeLightbox() {
    lightbox.classList.remove('active');
    setTimeout(() => {
        document.body.style.overflow = '';
    }, 300);
}

// Update lightbox with current image
function updateLightbox() {
    const currentImage = galleryData[currentImageIndex];
    lightboxImg.src = currentImage.src;
    lightboxImg.alt = currentImage.title;
    lightboxCaption.textContent = currentImage.title;
}

// Show previous image
function showPrevImage() {
    currentImageIndex = (currentImageIndex - 1 + galleryData.length) % galleryData.length;
    updateLightbox();
}

// Show next image
function showNextImage() {
    currentImageIndex = (currentImageIndex + 1) % galleryData.length;
    updateLightbox();
}

// Initialize the gallery when page loads
window.addEventListener('DOMContentLoaded', initGallery);