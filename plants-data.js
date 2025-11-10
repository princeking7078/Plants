// ✅ Product Data
const plantproducts = {
    "money-plant": {
        name: "Money Plant",
        price: 58,
        oldPrice: 99,
        images: [
            "https://m.media-amazon.com/images/I/71iW6b8PTIL._SX569_.jpg",
            "https://www.ugaoo.com/cdn/shop/products/GroPot_1cd9e614-4bc8-4c54-94a9-d8d30df5fc27.jpg?v=1748669388&width=750",
            "https://m.media-amazon.com/images/I/5109XgRPsBL.jpg",
            "https://m.media-amazon.com/images/I/612s5dnUdOL.jpg",
            "https://m.media-amazon.com/images/I/61jyjG6T8nL.jpg"
        ],
        description: "The money plant isn't just a beautiful trailing vine—it's a symbol of good fortune and a natural air purifier. Its heart-shaped leaves add a decorative touch while filtering out harmful toxins like formaldehyde and benzene. With its easy-to-care-for nature, you get all the benefits of a lush houseplant with none of the fuss. ",
        size: "small",
        care: {
            lightRequirements: "Prefers Bright Indirect Light, which promotes faster growth and larger leaves. However, it is highly tolerant and can adapt to  Light conditions, though growth will be slower.",
            wateringInstructions: "Water thoroughly only when the top 2-3 inches of soil are dry. Check moisture by sticking a finger into the soil. Reduce watering frequency in winter as the plant's growth slows down.",
            temperatureRange: "The ideal temperature range is 18°C to 30°C (65°F to 85°F). Protect the plant from cold drafts and temperatures below 10°C (50°F), which can cause permanent damage.",
            humidityNeeds: "Tolerates average household humidity but will thrive with higher levels (50%+). Increase humidity by placing it on a pebble tray with water or by using a room humidifier.",
            fertilizerSchedule: "Feed with a balanced, liquid houseplant fertilizer (diluted to half-strength) once a month during the active growing season (Spring and Summer). Stop fertilizing completely in Autumn and Winter."
        }
    },

    "arica-palm": {
        name: "Arica Palm",
        price: 99,
        oldPrice: 149,
        images: [
            "https://www.ugaoo.com/cdn/shop/files/DSC_0103_1.jpg?v=1744964539&width=750",
            "https://www.ugaoo.com/cdn/shop/files/areca-palm-plant-32515464233092.jpg?v=1744964539&width=750",
            "https://res.cloudinary.com/dszy67wp5/image/upload/v1753288348/MAIN_a64f6e3e-e44c-4174-95d1-54930511f8f4_hnln9r.webp"
        ],
        description: "The Areca Palm (Dypsis lutescens), also known as the Butterfly Palm or Golden Cane Palm, is a popular indoor and outdoor plant known for its graceful appearance and air-purifying qualities. It is often chosen as a decorative plant for homes, offices, and public spaces due to its elegant fronds and tropical vibes. Size: 3 Fit",
        size: "midium",
        care: {
            lightRequirements: "Thrives in **Bright Indirect Light**. Direct, harsh sunlight can scorch the fronds and turn them yellow. An east or west-facing window is usually ideal.",
            wateringInstructions: "Keep the soil consistently moist but **never soggy**. Water when the top inch of soil feels slightly dry to the touch. Use distilled or rainwater if possible to prevent brown tips from mineral buildup, and reduce watering in winter.",
            temperatureRange: "Requires warmth; the ideal range is **18°C to 24°C (65°F to 75°F)**. Avoid temperatures below 13°C (55°F) and keep away from cold drafts from windows or air conditioning vents.",
            humidityNeeds: "High humidity is essential. Aim for 50% or above. **Mist the fronds daily**, group it with other plants, or place a **humidifier** nearby to prevent browning of the leaf tips.",
            fertilizerSchedule: "Fertilize with a time-release granular fertilizer or a liquid houseplant fertilizer once a month from **Spring through early Autumn**. Use a fertilizer specifically formulated for palms, following the product's instructions for dilution."
        }
    },

    "tulsi": {
        name: "Tulsi",
        price: 25,
        oldPrice: 49,
        images: [
            "https://res.cloudinary.com/dszy67wp5/image/upload/v1754053876/bbaa1611-4c8b-413a-809a-581e64d900a5-thumbnail_ab8hvt.webp",
            "https://res.cloudinary.com/dszy67wp5/image/upload/v1753275961/generated-image_a8oywx.png",
            "https://mediaserver.krishnanursery.in/7492-large_default/tulsi-plant.jpg",
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3sDrw8bBOyMXJVZj_jKJjgLzpyeaqAUiCKQ&s"
        ],
        description: "Tulsi, or Holy Basil (Ocimum sanctum), is an aromatic, much-branched perennial shrub native to India, characterized by its fragrant, oval or oblong leaves, and small, purplish flowers. Cultivated for its diverse medicinal properties, especially its use in Ayurveda, it is a sacred plant in Hinduism and possesses antioxidant, anti-inflammatory, and antimicrobial properties, largely due to compounds like eugenol",
        size: "Small",
        care: {
            lightRequirements: "Requires at least 6 hours of **Full Sun** (direct light) daily for best growth and leaf production. A south-facing window is ideal for indoor cultivation.",
            wateringInstructions: "Prefers consistently moist, well-drained soil. **Water when the top half-inch of soil is dry.** Avoid overwatering, which can lead to root rot. Ensure the pot has excellent drainage.",
            temperatureRange: "The ideal range is **20°C to 30°C (68°F to 86°F)**. Tulsi is extremely sensitive to cold; protect it from temperatures below 10°C (50°F) and bring it indoors before the first expected frost.",
            humidityNeeds: "Tolerates average to high humidity. Standard household humidity is usually sufficient, but occasional misting or a pebble tray can be beneficial in very dry environments.",
            fertilizerSchedule: "Feed every 4-6 weeks with a balanced, organic liquid fertilizer or a compost tea during the main growing season (**Spring and Summer**). Reduce or stop feeding during the colder months when growth slows."
        }
    },
    "snake-plant": {
        name: "Snake Plant",
        price: 49,
        oldPrice: 110,
        images: [
            "https://m.media-amazon.com/images/I/51lp9YQ87jL._AC_UL320_.jpg"
        ],
        description: "The snake plant is a striking, low-maintenance houseplant known for its upright, sword-like leaves with distinctive patterns, making it perfect for beginners and busy individuals. It is highly adaptable, thriving in various light conditions from bright to low-light, and is very drought-tolerant. Beyond its aesthetic appeal, it is a powerful air purifier that helps remove toxins like formaldehyde, xylene, and benzene from the air. ",
        size: "small ",
        care: {
            lightRequirements: "Thrives in **Bright Indirect Light** but is famously tolerant of **Low Light** conditions. Avoid direct, harsh afternoon sun which can scorch the leaf tips.",
            wateringInstructions: "The most common way to kill a snake plant is overwatering. **Allow the soil to dry out completely** between waterings—this can take several weeks, especially in winter. It is better to underwater than overwater.",
            temperatureRange: "Optimal growth occurs between **18°C and 35°C (65°F and 95°F)**. It is a very hardy plant but must be protected from freezing temperatures below 10°C (50°F).",
            humidityNeeds: "Low humidity is acceptable and even preferred. High humidity combined with overwatering can lead to fungal problems or rot. No misting is required.",
            fertilizerSchedule: "Fertilize sparingly. Use a balanced liquid houseplant fertilizer (diluted to half-strength) **only once or twice** during the active growing period (**Spring and Summer**). No fertilizer is needed during the rest of the year."
        }
    },
    "rose-plant": {
        name: "Rose Plant",
        price: 109,
        oldPrice: 199,
        images: [
            "https://res.cloudinary.com/dszy67wp5/image/upload/v1753288877/1000069302_cm7lq6.jpg",
            "https://cdn.mos.cms.futurecdn.net/LNmih3ug6YZufqNSHh52mD.jpg",
            "https://5.imimg.com/data5/SELLER/Default/2024/10/460467597/IW/PV/EU/12230277/ros1-1-500x500.jpg",
            "https://m.media-amazon.com/images/I/61g9IMCuACL._SX569_.jpg",
            "https://m.media-amazon.com/images/I/61iAhQ-s6bL._SX569_.jpg"
        ],
        "description": "A vibrant red rose plant suitable for outdoor gardens. Prefers sunny spots with partial shade during summer. Requires well-drained soil enriched with manure.",
        size: "Medium",
        care: {
            lightRequirements: "Requires at least 6 hours of **Full Sun** (direct light) daily for optimal blooming. Can tolerate bright light but flowering will be diminished.",
            wateringInstructions: "Keep soil evenly moist, but not saturated. **Water deeply when the top inch of soil is dry.** In the summer heat, this may be daily. Reduce watering significantly in the dormant winter months.",
            temperatureRange: "Roses are hardy but prefer a range of **15°C to 28°C (59°F to 82°F)** during the growing season. They require a cool dormancy period (near freezing) in winter for the best spring flush, but protect potted roses from extreme, sustained frost.",
            humidityNeeds: "Tolerates average outdoor humidity. Good air circulation is more critical than high humidity to prevent fungal diseases like black spot and powdery mildew. Avoid wetting the leaves when watering.",
            fertilizerSchedule: "Feed every 2-4 weeks with a balanced **rose-specific fertilizer** that is high in phosphorus, starting at the beginning of the growing season (Spring) and stopping about 6-8 weeks before the first expected frost."
        }
    },

    "peace-lily": {
        name: "Peace Lily Plant",
        price: 109,
        oldPrice: 250,
        images: [
            "https://www.ugaoo.com/cdn/shop/products/GroPot.jpg?v=1752582658&width=750"
        ],
        description: "Elegant white blooms and dark green foliage—perfect for low‑light indoor spaces; air‑purifying and easy to care.",
        size: "Medium",
        care: {
            lightRequirements: "Prefers **Medium to Low Indirect Light**. Too much light can scorch the leaves, while too little will prevent blooming. An ideal sign for correct watering is a slight droop in the leaves.",
            wateringInstructions: "**Water when the top inch of soil is dry, or when the leaves begin to slightly droop.** Ensure thorough saturation and excellent drainage. Use filtered water to prevent brown tips caused by chlorine.",
            temperatureRange: "Ideal temperatures are between **18°C and 24°C (65°F to 75°F)**. Protect from cold drafts and temperatures below 13°C (55°F).",
            humidityNeeds: "Enjoys high humidity (50%+). **Mist the leaves regularly** or use a pebble tray to increase localized humidity, especially during dry winter months.",
            fertilizerSchedule: "Feed every 4-6 weeks with a balanced liquid houseplant fertilizer during the main growing season (**Spring and Summer**). Over-fertilization can cause browning leaf tips."
        }
    },

    "anthurium-red-plant": {
        name: "Anthurium Red Plant",
        price: 399,
        oldPrice: 999,
        images: [
            "https://www.ugaoo.com/cdn/shop/files/DSC_1048.jpg?v=1748850924&width=750"
        ],
        description: "Vibrant red heart‑shaped flowers with glossy leaves; adds tropical charm and bright contrast indoors.",
        size: "medium",
        care: {
            lightRequirements: "Thrives in **Bright Indirect Light**. Direct sun will scorch the glossy leaves and the colorful spathes (flowers). A north or east-facing window works best.",
            wateringInstructions: "**Water when the top inch of potting medium is dry.** They prefer consistent, light moisture but should never sit in water, which can lead to root rot. Use a chunky, well-draining mix.",
            temperatureRange: "Requires warm conditions, ideally **20°C to 28°C (68°F to 82°F)**. Avoid cold temperatures and sudden drops below 15°C (60°F).",
            humidityNeeds: "Requires high humidity (60%+). **Mist daily** or place in a naturally humid area like a kitchen or bathroom, or use a dedicated humidifier for optimal health and flowering.",
            fertilizerSchedule: "Apply a balanced liquid fertilizer (high in phosphorus for better blooms), diluted to half-strength, every 6-8 weeks during the **Spring and Summer** growing seasons. Flush the soil periodically to prevent salt buildup."
        }
    },
    "poinsettia-pink-plant": {
        name: "Poinsettia Pink Plant",
        price: 249,
        oldPrice: 399,
        images: [
            "https://www.ugaoo.com/cdn/shop/files/medium2-797.jpg?v=1703154419&width=750"
        ],
        description: "Festive pink bracts with lush green foliage—ideal for seasonal décor and bright accents.",
        size: "Medium",
        care: {
            lightRequirements: "Needs **Bright, Direct Light** for the colorful bracts to develop and maintain their color. Place it in a south or west-facing window.",
            wateringInstructions: "Keep the soil consistently moist, but not waterlogged. **Water thoroughly when the top of the soil is dry to the touch.** Do not allow the plant to sit in water or dry out completely.",
            temperatureRange: "The ideal temperature is **18°C to 22°C (65°F to 72°F)**. It is highly sensitive to temperature fluctuations; keep it away from cold drafts and direct heat sources.",
            humidityNeeds: "Prefers average to high household humidity. Occasional misting or a pebble tray can help, but ensure good air circulation to prevent powdery mildew.",
            fertilizerSchedule: "Generally, no fertilizer is needed while the plant is in bloom. If keeping the plant for re-blooming, start a balanced liquid feed once a month after the colored bracts have dropped (around late spring/early summer)."
        }
    },
    "ixora-rugmini-plant-pink": {
        name: "Ixora (Rugmini) Plant - Pink",
        price: 189,
        oldPrice: 499,
        images: [
            "https://www.ugaoo.com/cdn/shop/products/GroPot_a8fd0345-9ed7-4838-80f7-53964632fd63.jpg?v=1696411817&width=750"
        ],
        description: "Tiny clustered pink flowers on evergreen shrub; great for balconies or patios, thrives in sunlight.",
        size: "Medium",
        care: {
            lightRequirements: "Requires **Full Sun to Partial Shade** for best flowering, with at least 4-6 hours of direct sun daily. Less light will result in fewer blooms.",
            wateringInstructions: "Keep the soil consistently moist, especially during the hot growing season. **Water when the top inch of soil is dry.** Use slightly acidic water if possible, as it is sensitive to high-pH water.",
            temperatureRange: "Ideal range is **20°C to 30°C (68°F to 86°F)**. This is a tropical plant; protect it from temperatures below 10°C (50°F).",
            humidityNeeds: "Prefers high humidity. Regular misting, especially if kept indoors, or grouping with other plants will help maintain a healthy environment.",
            fertilizerSchedule: "Feed monthly from **Spring through Fall** with a fertilizer formulated for acid-loving plants (e.g., Azalea or Rhododendron fertilizer). Look for a product rich in nitrogen and potassium to encourage robust flowering."
        }
    },

    // 💰 Best Deals 50% off

    "broken-heart-plant": {
        name: "Broken Heart Plant",
        price: 89,
        oldPrice: 799,
        images: [
            "https://www.ugaoo.com/cdn/shop/files/GroPot_958f4786-d1ed-4b37-923c-d067a44fb201.jpg?v=1714570877&width=750"
        ],
        description: "Delicate tear‑drop shaped leaves in deep green; compact and ornamental for desks or shelves.",
        size: "Small",
        care: {
            lightRequirements: "Thrives in **Bright Indirect Light**. Direct sun can scorch the delicate leaves. An east or north-facing window is usually ideal.",
            wateringInstructions: "**Water when the top half-inch of soil feels dry.** This plant is sensitive to overwatering; ensure the pot has excellent drainage. Reduce watering in winter.",
            temperatureRange: "Ideal temperature range is **18°C to 24°C (65°F to 75°F)**. It does not tolerate cold drafts or temperatures below 13°C (55°F).",
            humidityNeeds: "Prefers high humidity (50%+). **Mist lightly** or use a pebble tray with water to maintain a moist environment around the plant.",
            fertilizerSchedule: "Feed with a diluted, balanced liquid houseplant fertilizer once a month during the **Spring and Summer** growing season. Do not fertilize in the fall or winter."
        }
    },
    "money-plant-golden": {
        name: "Money Plant Golden",
        price: 99,
        oldPrice: 199,
        images: [
            "https://www.ugaoo.com/cdn/shop/products/GroPot_1cd9e614-4bc8-4c54-94a9-d8d30df5fc27.jpg?v=1748669388&width=750",
            "https://m.media-amazon.com/images/I/71iW6b8PTIL._SX569_.jpg",
            "https://m.media-amazon.com/images/I/5109XgRPsBL.jpg",
            "https://m.media-amazon.com/images/I/612s5dnUdOL.jpg",
            "https://m.media-amazon.com/images/I/61jyjG6T8nL.jpg"
        ],
        description: "Golden-yellow variegated leaves on trailing vine; easy to grow, great for window hangers or pots.",
        size: "medium",
        care: {
            lightRequirements: "Requires **Bright Indirect Light** to maintain the golden variegation. In low light, the leaves will revert to a more solid green. Avoid direct afternoon sun.",
            wateringInstructions: "**Water thoroughly only when the top 2-3 inches of soil are dry.** Overwatering is the biggest risk; allow the soil to fully dry out before the next watering session. Reduce frequency in winter.",
            temperatureRange: "The ideal temperature range is **18°C to 30°C (65°F to 85°F)**. It is a tropical plant and should be protected from temperatures below 10°C (50°F).",
            humidityNeeds: "Tolerates average household humidity but benefits from increased humidity (50%+) for lush growth. Grouping plants or using a pebble tray will suffice.",
            fertilizerSchedule: "Feed with a balanced, liquid houseplant fertilizer (diluted to half-strength) once a month during the active growing season (**Spring and Summer**). Fertilization is unnecessary in colder months."
        }
    },
    "syngonium-pink-plant": {
        name: "Syngonium Pink Plant",
        price: 139,
        oldPrice: 320,
        images: [
            "https://www.ugaoo.com/cdn/shop/products/AtlantisPlanter-Teal_ea3b6789-8df5-4623-b118-9ab895245c48.jpg?v=1680417998&width=360"
        ],
        description: "Arrow‑head shaped leaves with pink tints; adaptable climber for indoor corners or trellis.",
        size: "medium",
        care: {
            lightRequirements: "Thrives in **Bright Indirect Light**. This light level is crucial for maintaining the plant's vibrant pink coloration. Low light will cause the color to fade to green.",
            wateringInstructions: "Keep the soil consistently moist during the growing season. **Water when the top inch of soil is dry.** Allow the topsoil to dry before watering again to prevent root rot.",
            temperatureRange: "Ideal range is **18°C to 24°C (65°F to 75°F)**. It is sensitive to cold and should be kept above 15°C (60°F).",
            humidityNeeds: "High humidity is preferred (60%+). **Mist the plant daily**, use a pebble tray, or place a small humidifier nearby to prevent dry leaf edges.",
            fertilizerSchedule: "Feed monthly from **Spring through early Autumn** with a balanced liquid fertilizer diluted to half-strength. Suspend feeding in late fall and winter."
        }
    },
    "monstera-deliciosa-plant": {
        name: "Monstera Deliciosa Plant",
        price: 359,
        oldPrice: 1189,
        images: [
            "https://www.ugaoo.com/cdn/shop/files/1_44713654-fadc-43c3-868b-966b8c624bbf.jpg?v=1706608270&width=750"
        ],
        description: "Iconic split‑leaf tropical with dramatic foliage; grows well in bright, indirect light.",
        size: "Large",
        care: {
            lightRequirements: "Requires **Bright Indirect Light** to develop its characteristic leaf fenestrations (splits). Too little light will result in smaller leaves with no splits. Avoid direct afternoon sun.",
            wateringInstructions: "**Allow the top 2 inches of soil to dry out completely** between waterings. Water deeply until it runs out of the drainage holes. Overwatering is a common cause of yellowing leaves.",
            temperatureRange: "The ideal range is **20°C to 30°C (68°F to 86°F)**. Protect from temperatures below 15°C (60°F) and cold drafts.",
            humidityNeeds: "Prefers high humidity (60% or higher). **Mist the aerial roots and leaves frequently**, use a humidifier, or place in a bathroom to promote lush, healthy growth.",
            fertilizerSchedule: "Fertilize once a month with a balanced, liquid houseplant fertilizer during the **Spring and Summer** growing seasons. Use half the recommended strength to prevent nutrient burn."
        }
    },
    "peperomia-green-plant": {
        name: "Peperomia Green Plant",
        price: 189,
        oldPrice: 450,
        images: [
            "https://www.ugaoo.com/cdn/shop/products/LagosPlanter-Mocca_0ade021a-89b8-4814-93d9-2d7381decd99.jpg?v=1749020754&width=360"
        ],
        description: "Compact and lush foliage plant—perfect for tabletops, tolerates moderate light and humidity.",
        size: "Small",
        care: {
            lightRequirements: "Thrives in **Medium to Bright Indirect Light**. They can tolerate lower light but may become leggy. A north-facing or dappled east-facing window is suitable.",
            wateringInstructions: "These plants store water in their leaves, making them prone to overwatering. **Allow the top 50-75% of the soil to dry out** before watering. Reduce frequency in cooler months.",
            temperatureRange: "Ideal range is **18°C to 24°C (65°F to 75°F)**. Keep away from cold windows and vents, as they do not tolerate temperatures below 10°C (50°F).",
            humidityNeeds: "Tolerates average household humidity but appreciates higher levels. Placing the pot on a **pebble tray** is an effective, low-effort way to boost humidity.",
            fertilizerSchedule: "Feed lightly (diluted to half-strength) with a balanced liquid fertilizer every 2-3 months during the active growing season (**Spring and Summer**). They are not heavy feeders."
        }
    },
    "croton-petra-xl": {
        name: "Croton Petra XL",
        price: 450,
        oldPrice: 1999,
        images: [
            "https://www.ugaoo.com/cdn/shop/files/xl_in_round_pot_-037.jpg?v=1741422891&width=750"
        ],
        description: "Bold, multicolored leaves in yellow, green and red; statement indoor plant in bright spots.",
        size: "Large",
        care: {
            lightRequirements: "Requires **Bright, Direct Light** for several hours daily to maintain the bold, varied coloration. Insufficient light will cause the new leaves to be solid green.",
            wateringInstructions: "Keep the soil consistently moist, but not soggy. **Water when the top inch of soil feels dry.** They are sensitive to drying out, which can cause leaf drop. Reduce watering in winter.",
            temperatureRange: "Prefers warm temperatures, ideally **20°C to 30°C (68°F to 86°F)**. Avoid cold drafts and sudden temperature changes, as this is a common reason for leaf loss.",
            humidityNeeds: "Requires high humidity (60%+). **Mist the leaves frequently**, especially if kept indoors, or use a humidifier to prevent spider mite infestations and leaf browning.",
            fertilizerSchedule: "Feed monthly with a balanced liquid houseplant fertilizer from **Spring through early Autumn**. Suspend fertilization in the winter."
        }
    },
    "chlorophytum-spider-plant": {
        name: "Chlorophytum Spider Plant",
        price: 250,
        oldPrice: 447,
        images: [
            "https://www.ugaoo.com/cdn/shop/products/GroPot_b025ad6f-e776-4187-8c3e-4ce50dd7af2a.jpg?v=1748851129&width=750"
        ],
        description: "Classic air‑purifying spider plant; arching foliage with baby plantlets—very low‑care.",
        size: "Medium",
        care: {
            lightRequirements: "Thrives in **Bright Indirect Light**. It can tolerate low light, but the variegation may fade, and it will produce fewer 'spiderettes.' Avoid direct, scorching sun.",
            wateringInstructions: "Keep the soil evenly moist during the active growth period. **Water when the top inch of soil is dry.** Use distilled or rainwater, as fluoride in tap water can cause brown tips.",
            temperatureRange: "Ideal temperatures are **18°C to 24°C (65°F to 75°F)**. It is quite adaptable but avoid extremes and temperatures below 10°C (50°F).",
            humidityNeeds: "Tolerates average household humidity well. If the air is very dry, occasional misting can help prevent browning of the leaf tips.",
            fertilizerSchedule: "Feed with a balanced liquid houseplant fertilizer (diluted to half-strength) every 2-4 weeks during the **Spring and Summer** growing season. Stop feeding in the fall and winter."
        }
    },
    "draceana-dara-singh-xl": {
        name: "Draceana Dara Singh - XL",
        price: 890,
        oldPrice: 2299,
        images: [
            "https://www.ugaoo.com/cdn/shop/files/xl_in_round_pot_-046.jpg?v=1741424964&width=750"
        ],
        description: "Sturdy Dracaena with variegated leaves; great tall accent plant for low‑light interiors.",
        size: "Large",
        care: {
            lightRequirements: "Tolerates **Low Light** but thrives best in **Bright Indirect Light**. Lower light may reduce the vibrancy of the variegation. Avoid direct sun, which burns the leaves.",
            wateringInstructions: "**Allow the top half of the soil to dry out completely** before watering. Dracaenas are sensitive to overwatering and are prone to root rot. Use filtered water to avoid browning leaf tips from fluoride and salts.",
            temperatureRange: "Ideal range is **20°C to 26°C (68°F to 78°F)**. Protect from cold drafts and temperatures below 15°C (60°F).",
            humidityNeeds: "Prefers average to high humidity. Occasional misting or a nearby humidifier will help keep the foliage looking its best and prevent brown edges.",
            fertilizerSchedule: "Fertilize once or twice during the **Spring and Summer** with a balanced liquid houseplant fertilizer diluted to half-strength. Do not fertilize in fall or winter."
        }
    },
    "fiddle-leaf": {
        name: "Fiddle Leaf Fig Plant",
        price: 289,
        oldPrice: 999,
        images: [
            "https://storage.googleapis.com/a1aa/image/8508343a-58f9-43fd-beb1-08c0748b2871.jpg"
        ],
        description: "Broad glossy leaves create a sculptural look; prefers bright, filtered light—trendy indoor tree.",
        size: "Large",
        care: {
            lightRequirements: "Requires copious amounts of **Bright, Filtered Light** to thrive. Place in a south or west-facing window, protected from intense midday sun. Insufficient light leads to leaf drop.",
            wateringInstructions: "**Water thoroughly only when the top 2-3 inches of soil are completely dry.** Ensure the pot has excellent drainage, and do not let the plant sit in standing water. Water less frequently in winter.",
            temperatureRange: "The ideal range is **18°C to 24°C (65°F to 75°F)**. This plant is very sensitive to drafts and temperature changes; maintain a consistent environment.",
            humidityNeeds: "Prefers high humidity. **Mist the leaves frequently**, especially new growth, or use a humidifier. Dry conditions can lead to crispy brown edges on the large leaves.",
            fertilizerSchedule: "Feed monthly from **Spring through early Autumn** with a liquid fertilizer formulated for trees or a balanced houseplant food. Suspend feeding during the cooler, darker months."
        }
    },
    "zz-plant": {
        name: "ZZ Plant",
        price: 289,
        oldPrice: 999,
        images: [
            "https://storage.googleapis.com/a1aa/image/352f79df-0b28-4a74-afbf-c558358f3013.jpg"
        ],
        description: "Glossy, dark green leaves on thick stems; thrives in low light and very drought‑tolerant.",
        size: "Medium",
        care: {
            lightRequirements: "Tolerates **Low Light** conditions better than most plants, but optimal growth occurs in **Bright Indirect Light**. Avoid direct sun, which can scorch the foliage.",
            wateringInstructions: "Highly drought-tolerant due to water stored in rhizomes. **Allow the soil to dry out completely, plus a few extra days, before watering.** Water sparingly; overwatering is the number one killer.",
            temperatureRange: "The ideal range is **18°C to 26°C (65°F to 78°F)**. Avoid cold temperatures, especially anything below 10°C (50°F).",
            humidityNeeds: "Tolerates low humidity very well. No special humidity requirements or misting are needed.",
            fertilizerSchedule: "Fertilize sparingly—**once or twice a year** at most—during the summer growing season, using a balanced liquid houseplant fertilizer diluted to half-strength."
        }
    },
    "aloe-vera": {
        name: "Aloe Vera",
        price: 289,
        oldPrice: 999,
        images: [
            "https://storage.googleapis.com/a1aa/image/10d22c5e-ffa0-4763-4882-c76adca1c6b4.jpg"
        ],
        description: "Medicinal succulent with spiky green leaves; soothing gel inside and thrives in sunny spots.",
        size: "Small",
        care: {
            lightRequirements: "Prefers **Bright Light** with a few hours of **Direct Sun** (morning or late afternoon) daily. Place in a south or west-facing window. Insufficient light leads to weak, floppy growth.",
            wateringInstructions: "As a succulent, it is very drought-tolerant. **Allow the soil to dry out completely** between waterings. In winter, water very sparingly (once a month or less).",
            temperatureRange: "Ideal range is **20°C to 26°C (68°F to 78°F)**. It can tolerate warmer temperatures but must be protected from frost and temperatures below 10°C (50°F).",
            humidityNeeds: "Tolerates low humidity very well, typical of arid environments. No additional humidity is required.",
            fertilizerSchedule: "Fertilize sparingly—**once a year in the spring**—with a balanced liquid fertilizer formulated for succulents or cacti, diluted to half-strength."
        }
    },
    "verona-diamond": {
        name: "Verona Diamond Planter",
        price: 199,
        images: [
            "https://www.ugaoo.com/cdn/shop/files/5_d659ac64-2437-42e1-b3da-c998f1a4990f.jpg?v=1687868295&width=750",
            "https://storage.googleapis.com/a1aa/image/996419ea-f18c-486f-8b7c-7b54faf33a37.jpg",
            "https://storage.googleapis.com/a1aa/image/bce40387-eeee-44ea-771f-b031955d0b14.jpg",
            "https://storage.googleapis.com/a1aa/image/206b779d-30ee-49f9-02d4-c35bd184243c.jpg",
            "https://storage.googleapis.com/a1aa/image/e294e522-bb9f-4d64-43b0-e76a20620fa9.jpg"
        ],
        // This is a planter, not a plant. Applying care instructions for a generic small houseplant (succulent).
        size: "Small",
        care: {
            lightRequirements: "N/A (This is a planter, not a plant.)",
            wateringInstructions: "N/A (This is a planter, not a plant.)",
            temperatureRange: "N/A (This is a planter, not a plant.)",
            humidityNeeds: "N/A (This is a planter, not a plant.)",
            fertilizerSchedule: "N/A (This is a planter, not a plant.)"
        }
    },
    //new data
    "marigold-plant": {
        name: "Marigold Plant",
        price: 29,
        oldPrice: 49,
        images: [
            "https://littleveggiepatchco.com.au/cdn/shop/files/marigold_1.jpg?v=1706473798",
            "https://5.imimg.com/data5/SELLER/Default/2022/5/NK/AH/BG/136079621/yellow-merigold-flower-plant.jpg",
            "https://dukaan.b-cdn.net/700x700/webp/media/3fd9d478-ad76-4dc0-a31d-45f6e5ac83b3.png",
        ],
        description: "A vibrant red marigold plant in a 6-inch pot, ideal for home gardens, balconies, and festive decorations.",
        size: "Small",
        care: {
            lightRequirements: "Requires **Full Sun** (6+ hours of direct sun) for best flowering. Can tolerate partial shade, but blooming will be less prolific.",
            wateringInstructions: "Water deeply and regularly, especially in dry, hot weather. **Allow the top inch of soil to dry out** between waterings. Avoid wetting the foliage to prevent powdery mildew.",
            temperatureRange: "Thrives in temperatures between **20°C to 30°C (68°F to 86°F)**. It is an annual and is killed by frost, so plant after the danger of freezing has passed.",
            humidityNeeds: "Tolerates average to low humidity. Good air circulation is essential for preventing fungal issues.",
            fertilizerSchedule: "Fertilize once a month with a balanced, all-purpose liquid fertilizer, especially if grown in containers. Avoid high-nitrogen fertilizers, which can produce more leaves than flowers."
        }
    },

    "spider-plant-small": { // Correcting key collision: Renamed from "spider-plant" to "spider-plant-small"
        name: "Spider Plant (Small)",
        price: 59,
        images: [
            "https://m.media-amazon.com/images/I/61bfaK6hWpL._SX569_.jpg",
            "https://m.media-amazon.com/images/I/51xK36oPlmL._SX569_.jpg",
            "https://m.media-amazon.com/images/I/61tC5IHek1L._SX569_.jpg",
            "https://m.media-amazon.com/images/I/61VlsxT5BaL._SX569_.jpg"
        ],
        "description": "A healthy, variegated spider plant in a 4-inch plastic pot, perfect for indoor or outdoor decoration. Prefers bright, indirect light and well-drained soil mix.",
        size: "Small",
        care: {
            lightRequirements: "Thrives in **Bright Indirect Light**. It can tolerate low light, but the variegation may fade, and it will produce fewer 'spiderettes.' Avoid direct, scorching sun.",
            wateringInstructions: "Keep the soil evenly moist during the active growth period. **Water when the top inch of soil is dry.** Use distilled or rainwater, as fluoride in tap water can cause brown tips.",
            temperatureRange: "Ideal temperatures are **18°C to 24°C (65°F to 75°F)**. It is quite adaptable but avoid extremes and temperatures below 10°C (50°F).",
            humidityNeeds: "Tolerates average household humidity well. If the air is very dry, occasional misting can help prevent browning of the leaf tips.",
            fertilizerSchedule: "Feed with a balanced liquid houseplant fertilizer (diluted to half-strength) every 2-4 weeks during the **Spring and Summer** growing season. Stop feeding in the fall and winter."
        }
    },
    "rubber-plant-black": {
        name: "Rubber plant black",
        price: 119,
        images: [
            "https://nurserylive.com/cdn/shop/products/nurserylive-rubber-tree-rubber-plant-ficus-elastica-small-plant-819163_600x600.jpg?v=1751717872",
            "https://nurserylive.com/cdn/shop/products/nurserylive-plants-rubber-tree-rubber-plant-ficus-elastica-small-plant-16969285337228_600x600.jpg?v=1751717854",
            "https://nurserylive.com/cdn/shop/products/nurserylive-plants-rubber-tree-rubber-plant-ficus-elastica-small-plant-16969285304460_600x600.jpg?v=1751717854",
            "https://nurserylive.com/cdn/shop/products/nurserylive-rubber-tree-rubber-plant-ficus-elastica-small-plant-2-914211_540x720.jpg?v=1751717854"
        ],
        "description": "A small Ficus elastica with glossy, dark green leaves, perfect for indoor spaces. Known for its air-purifying qualities and resilience, it thrives in various lighting conditions.",
        size: "Medium",
        care: {
            lightRequirements: "Prefers **Bright Indirect Light**. The dark leaves can tolerate medium light but will grow faster and larger with more light. Avoid harsh direct sun.",
            wateringInstructions: "**Allow the top 2-3 inches of soil to dry out** before watering. Water deeply until it drains. Overwatering is the main threat, leading to leaf drop. Reduce frequency significantly in winter.",
            temperatureRange: "Ideal range is **18°C to 24°C (65°F to 75°F)**. Keep away from cold drafts, as this can cause the leaves to fall off. Protect from temperatures below 13°C (55°F).",
            humidityNeeds: "Enjoys moderate to high humidity. **Wiping the large leaves with a damp cloth** not only increases local humidity but also keeps them clean and glossy.",
            fertilizerSchedule: "Feed monthly from **Spring through early Autumn** with a balanced liquid fertilizer diluted to half-strength. Do not fertilize during the dormant winter months."
        }
    },
    "mogra-flower-plant": {
        name: "Mogra Flower Plant",
        price: 109,
        images: [
            "https://m.media-amazon.com/images/I/61xreWtQL6L._SX569_.jpg",
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQl87MPEe4UXI2nXt3lwp2TJvkJP4G-fWVCkiBC8XirnbHvfGmxegm9WDyfaJgarccnHVE&usqp=CAU",
            "https://m.media-amazon.com/images/I/51sqP917yFL._SX679_.jpg",
            "https://m.media-amazon.com/images/I/61ybTWwrJtL._SX569_.jpg"
        ],
        description: "A fragrant jasmine plant with pure white blooms, ideal for balconies and gardens. Comes in a 6-inch plastic pot, perfect for gifting or home decor.",
        size: "Medium",
        care: {
            lightRequirements: "Requires **Full Sun** (at least 6 hours of direct sun) for abundant flowering. Can tolerate partial shade, but this will reduce bloom quantity.",
            wateringInstructions: "Prefers moist, well-draining soil. **Water deeply when the top inch of soil is dry.** Do not let the plant dry out completely during the flowering season. Reduce watering in winter.",
            temperatureRange: "Thrives in warm, tropical temperatures, ideally **22°C to 30°C (72°F to 86°F)**. It is not frost-tolerant and must be protected from temperatures below 15°C (60°F).",
            humidityNeeds: "High humidity is highly beneficial for flowering. **Misting regularly** in the morning or placing it near a water source will help.",
            fertilizerSchedule: "Feed every 2-4 weeks with a fertilizer rich in phosphorus and potassium (a 'bloom booster') throughout the active blooming season (**Spring to Fall**). Stop feeding in the late fall/winter."
        }
    },


    "jade-plant": {
        name: "Jade Plant",
        price: 109,
        images: [
            "https://m.media-amazon.com/images/I/51n0fa4c-iL.jpg",
            "https://m.media-amazon.com/images/I/61o8GcQyhgL._SX569_.jpg",
            "https://m.media-amazon.com/images/I/616VY-kjynL._SX569_.jpg",
            "https://m.media-amazon.com/images/I/412GnpG5eIL.jpg",
            "https://m.media-amazon.com/images/I/510P5dDuRSL.jpg",
            "https://m.media-amazon.com/images/I/814E+lctNHL._AC_UF480,480_SR480,480_.jpg"
        ],
        description: "A healthy Crassula Ovata (Jade) plant in a black pot, ideal for both indoor and outdoor settings. Known for its air-purifying properties and easy care requirements.",
        size: "Medium",
        care: {
            lightRequirements: "Prefers **Bright Light** with a few hours of **Direct Sun** (morning is best). In low light, the plant will become leggy and the leaves will be less vibrant.",
            wateringInstructions: "As a succulent, it stores water in its leaves. **Allow the soil to dry out completely** before watering deeply. In winter, reduce watering to every 3-4 weeks.",
            temperatureRange: "The ideal range is **18°C to 24°C (65°F to 75°F)**. It is highly sensitive to frost; protect from temperatures below 10°C (50°F).",
            humidityNeeds: "Tolerates low humidity very well. High humidity combined with overwatering can lead to rot.",
            fertilizerSchedule: "Fertilize very lightly, using a balanced liquid fertilizer diluted to half-strength, **once in the spring and once in the summer**. No feeding is required in fall or winter."
        }
    },
    "croton-plants": {
        name: "Croton Plants",
        price: 109,
        images: [
            "https://m.media-amazon.com/images/I/61jZGCijQ3L._SX679_.jpg",
            "https://m.media-amazon.com/images/I/81IKqQdW9DL._SX679_.jpg",
            "https://m.media-amazon.com/images/I/81IKqQdW9DL._SX679_.jpg",
            "https://m.media-amazon.com/images/I/51DNnLoCB6L.jpg",
            "https://m.media-amazon.com/images/I/61RQNJpqm6L._SX679_.jpg",
        ],
        description: "A vibrant pack of 4 live Croton plants with multicolored foliage, perfect for indoor and outdoor spaces. Delivered in PP bags, ideal for adding color and style to your home or garden.",
        size: "Small",
        care: {
            lightRequirements: "Requires **Bright, Direct Light** for several hours daily to maintain the bold, varied coloration. Insufficient light will cause the new leaves to be solid green.",
            wateringInstructions: "Keep the soil consistently moist, but not soggy. **Water when the top inch of soil feels dry.** They are sensitive to drying out, which can cause leaf drop. Reduce watering in winter.",
            temperatureRange: "Prefers warm temperatures, ideally **20°C to 30°C (68°F to 86°F)**. Avoid cold drafts and sudden temperature changes, as this is a common reason for leaf loss.",
            humidityNeeds: "Requires high humidity (60%+). **Mist the leaves frequently**, especially if kept indoors, or use a humidifier to prevent spider mite infestations and leaf browning.",
            fertilizerSchedule: "Feed monthly with a balanced liquid houseplant fertilizer from **Spring through early Autumn**. Suspend feeding in the winter."
        }
    },

    "red-hibiscus-plants": {
        "name": "Red Hibiscus Plants",
        "price": 109,
        "images": [
            "https://m.media-amazon.com/images/I/51JhiWXKswL._AC_SX679_.jpg",
            "https://m.media-amazon.com/images/I/61Ufvj08ZzL._AC_SX679_.jpg",
            "https://m.media-amazon.com/images/I/61uLJ59oYkL._AC_SL1000_.jpg",
            "https://m.media-amazon.com/images/I/61BbZCr6HnL._AC_SX679_.jpg"

        ],
        "description": "Red Hibiscus live seedling, hardy and well rooted, approx 9-12 inch tall, suitable for patio or garden planting.",
        size: "Large",
        care: {
            lightRequirements: "Needs **Full Sun** (6+ hours of direct sun) to produce the most vibrant and abundant blooms. Plant outdoors or place on a sunny patio/balcony.",
            wateringInstructions: "Water heavily and consistently, especially when blooming. **Keep the soil evenly moist but well-drained**; do not allow the roots to sit in water. Reduce watering in winter.",
            temperatureRange: "Thrives in warm, tropical temperatures, ideally **20°C to 30°C (68°F to 86°F)**. Bring indoors or protect from any frost, as they are not cold-hardy.",
            humidityNeeds: "Prefers high humidity. **Mist the foliage daily** in dry weather or use a pebble tray if kept in a container indoors.",
            fertilizerSchedule: "Feed every 2 weeks during the active growing and blooming season (**Spring through Fall**) with a fertilizer high in potassium and low in phosphorus (e.g., a 10-4-12 blend)."
        }
    },
    "parijaat-harsingar": {
        "name": "Parijaat Harsingar",
        "price": 67,
        "images": [
            "https://m.media-amazon.com/images/I/61toWc5U8rL.jpg",
            "https://m.media-amazon.com/images/I/61P+Sp4yD7L._SL1024_.jpg",
            "https://m.media-amazon.com/images/I/61+fzf8rdZL.jpg",
            "https://m.media-amazon.com/images/I/5137ydh4PaL.jpg",
            "https://m.media-amazon.com/images/I/61pf4wqTN3L.jpg",
            "https://m.media-amazon.com/images/I/71SnLFY9eBL._SL1500_.jpg"
        ],
        "description": "A medicinal, night-flowering ornamental plant (Parijaat / Harsingar), commonly used for garden or spiritual purposes.",
        size: "Medium",
        care: {
            lightRequirements: "Prefers **Full Sun to Partial Shade**. Morning sun is ideal, with afternoon shade in very hot climates. Direct, intense midday sun can sometimes scorch the leaves.",
            wateringInstructions: "Keep the soil consistently moist but ensure it is very well-drained. **Water when the top inch of soil is dry.** Do not let the plant dry out completely, especially when budding.",
            temperatureRange: "Thrives in warm, tropical climates, ideally **20°C to 35°C (68°F to 95°F)**. It is a subtropical plant and is sensitive to frost; protect from temperatures below 10°C (50°F).",
            humidityNeeds: "Prefers moderate to high humidity. Regular watering and mulching can help maintain soil and ambient moisture.",
            fertilizerSchedule: "Feed every 4-6 weeks during the active growing and flowering period (**Summer and early Fall**) with a balanced organic fertilizer or compost. Reduce feeding during winter."
        }
    },

    "aglaonema-pink-beauty-plant": {
        "name": "Aglaonema Pink Beauty Plant",
        "price": 159,
        "images": [
            "https://www.ugaoo.com/cdn/shop/products/GroPot_86c3ca27-89d2-4c0d-9e08-2f50add72276.jpg?v=1755584506&width=750",
            "https://www.ugaoo.com/cdn/shop/products/AgalonemaPinkBeauty_detail.jpg?v=1755584506&width=750",
            "https://www.ugaoo.com/cdn/shop/files/AglaonemaPinkBeauty.jpg?v=1755584506&width=750",
            "https://www.ugaoo.com/cdn/shop/products/AgalonemaPinkBeauty_topangle.jpg?v=1755584506&width=750"
        ],
        "description": "Also called the Chinese Evergreen, this Aglaonema Pink Beauty thrives in low indirect light with little water. Its bright pink variegated leaves give a lovely pop of colour suited for indoor décor.",
        size: "Medium",
        care: {
            lightRequirements: "Thrives in **Low to Medium Indirect Light**. The pink coloration will be most vibrant in bright, filtered light. Avoid direct sun, which can burn the leaves.",
            wateringInstructions: "Water moderately. **Allow the top 2 inches of soil to dry out** before watering thoroughly. It's more tolerant of being dry than being soggy. Reduce watering in winter.",
            temperatureRange: "Ideal range is **18°C to 24°C (65°F to 75°F)**. Avoid cold drafts, as this is a tropical plant that is easily damaged by temperatures below 15°C (60°F).",
            humidityNeeds: "Prefers high humidity (50-60%). **Mist the leaves regularly** or use a humidifier to prevent browning of the leaf tips and edges.",
            fertilizerSchedule: "Feed every 6-8 weeks during the growing season (**Spring and Summer**) with a balanced liquid houseplant fertilizer diluted to half-strength. Do not fertilize in winter."
        }
    },

    "peace-lily-plant": {
        "name": "Peace Lily Plant",
        "price": 159,
        "images": [
            "https://www.ugaoo.com/cdn/shop/products/GroPot.jpg?v=1758694505&width=750",
            "https://www.ugaoo.com/cdn/shop/files/peace-lily-plant-32515230564484.jpg?v=1758694505&width=750",
            "https://www.ugaoo.com/cdn/shop/files/PeaceLilySmall_7bc91008-bcd8-4071-8f23-a103fc7d81fd.jpg?v=1758694505&width=750",
            "https://m.media-amazon.com/images/I/61WFGpK1eWL._SX679_.jpg"
        ],
        "description": "Premium peace lily live plant, known for its air-purifying qualities and elegant white blooms.",
        size: "Medium",
        care: {
            lightRequirements: "Prefers **Medium to Low Indirect Light**. Too much light can scorch the leaves, while too little will prevent blooming. An ideal sign for correct watering is a slight droop in the leaves.",
            wateringInstructions: "**Water when the top inch of soil is dry, or when the leaves begin to slightly droop.** Ensure thorough saturation and excellent drainage. Use filtered water to prevent brown tips caused by chlorine.",
            temperatureRange: "Ideal temperatures are between **18°C and 24°C (65°F to 75°F)**. Protect from cold drafts and temperatures below 13°C (55°F).",
            humidityNeeds: "Enjoys high humidity (50%+). **Mist the leaves regularly** or use a pebble tray to increase localized humidity, especially during dry winter months.",
            fertilizerSchedule: "Feed every 4-6 weeks with a balanced liquid houseplant fertilizer during the main growing season (**Spring and Summer**). Over-fertilization can cause browning leaf tips."
        }
    },

    "dieffenbachia-plant": {
        "name": "Dieffenbachia Plant",
        "price": 129,
        "images": [
            "https://m.media-amazon.com/images/I/71AC4H6rSKL._SX569_.jpg",
            "https://m.media-amazon.com/images/I/418h8FnoIbL.jpg"
        ],
        "description": "Indoor / outdoor broadleaf evergreen with shiny green leaves (possibly variegated); suitable for home decor.",
        size: "Large",
        care: {
            lightRequirements: "Thrives in **Bright Indirect Light**. Direct sun will scorch the leaves and fade the variegation. It can tolerate lower light but will become leggy.",
            wateringInstructions: "Keep the soil consistently moist but never soggy. **Water when the top 1-2 inches of soil are dry.** Reduce watering in winter. Ensure good drainage.",
            temperatureRange: "The ideal range is **18°C to 26°C (65°F to 78°F)**. It is highly sensitive to cold; keep it away from drafts and temperatures below 15°C (60°F).",
            humidityNeeds: "Prefers high humidity (50%+). **Mist the leaves frequently** or use a room humidifier to prevent browning of the leaf edges.",
            fertilizerSchedule: "Feed monthly with a balanced liquid houseplant fertilizer during the active growing season (**Spring through early Autumn**). Follow package directions for dilution and stop feeding in winter."
        }
    },

    "crassula-plant": {
        "name": "Crassula plant",
        "price": 59,
        "images": [
            "https://m.media-amazon.com/images/I/51aVFZn9L5L._SL1000_.jpg",
            "https://m.media-amazon.com/images/I/61lr8yXmomL._SL1000_.jpg",
            "https://m.media-amazon.com/images/I/51DEO0P9yZL._SL1000_.jpg",
            "https://m.media-amazon.com/images/I/61RRblJ8B2L._SL1000_.jpg",
            "https://m.media-amazon.com/images/I/81ku6bT0F-L._SL1500_.jpg"
        ],
        "description": "A compact jade (Crassula ovata) indoor plant in a 3-inch plastic pot — suited for desks, balconies, and gifting.",
        size: "Small",
        care: {
            lightRequirements: "Prefers **Bright Light** with a few hours of **Direct Sun** (morning is best). In low light, the plant will become leggy and the leaves will be less vibrant.",
            wateringInstructions: "As a succulent, it stores water in its leaves. **Allow the soil to dry out completely** before watering deeply. In winter, reduce watering to every 3-4 weeks.",
            temperatureRange: "The ideal range is **18°C to 24°C (65°F to 75°F)**. It is highly sensitive to frost; protect from temperatures below 10°C (50°F).",
            humidityNeeds: "Tolerates low humidity very well. High humidity combined with overwatering can lead to rot.",
            fertilizerSchedule: "Fertilize very lightly, using a balanced liquid fertilizer diluted to half-strength, **once in the spring and once in the summer**. No feeding is required in fall or winter."
        }
    }
}