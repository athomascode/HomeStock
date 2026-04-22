import { InventoryItem } from "../features/inventory/types";

export const mockInventory: InventoryItem[] = [
  {
    id: 1,
    name: "Paper Towels",
    category: "Household",
    quantity: 1,
    targetQuantity: 6,
    unit: "rolls",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCPhv7NcohjrubzWbJtAWK8y1_LOPRoaJKUYAOB_PduiJBpTG5ZxmB-6SrwmcXCBSgqK_Ufy4k4zct-IyJeUlYn07uA2JgzvLluxzxBLJdm9Z1JD_Nczk5TbzYpcTiZDYoC2vTXVpZGbjSbAODSSmaAXmTEHGzURYSVLEr2114SDEMB6FXrN-a9DfCDXI8bL1ajr9BDQbIeAWtyebhZZ26xs_cuvEqwpE7KpLV0b5FDPwvontfstAp1mkByEC_cBa5BcsE6qa85ajk"
  },
  {
    id: 2,
    name: "Dish Soap",
    category: "Kitchen",
    quantity: 2,
    targetQuantity: 2,
    unit: "btls",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBjlsJ2RdIXb3LvCTTJLovwewgUWr8fXLGJ0Ej2W5htB9oIqA4zBgL5M9jb0JYU1M-ccAomUoMXc_R5_QZ1Tsy028IP_cQkD6jWDjsfqCV89GFBjs1oB5qOOIE_RgeF8Dpa8WtxTo8PGWNuGmWI5NRw3WeNJHQbhiQeu-ICHu65Qw6ua89-_C264sie1LkZIEW9mEHhHTu3oQ3XrHApYICX5h5UHA1NEjWpXmnsIpbnFZCAhJc0zElV20AUrrx3p8NxInGE5nlmZpk"
  },
  {
    id: 3,
    name: "Pasta",
    category: "Pantry",
    quantity: 4,
    targetQuantity: 5,
    unit: "boxes",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA1zfDYG2P00I4LdfLOvt35oLWpLn4j5AOke40aJyEWb4Y07Djn4WqjOpWdbZ8_1ltokoX6pOZ8FQrgB7MEUi1rJ4Xj0YQmbmg-SfVrAXhARm9_5UkMjyAjI8ao1MF1g5zLttg3Bt9ZkI4uTF8uJEoGV6mJkmoyTOI15_RXDHwPGIOFddH7qBiTaKqDpEqgYQzQmWDt-TD1A122vBNQub6PHHZBpyAys46ZzbfeE3QyRJ50deNrMOW4Ni1f9B27HNMGSI7uVfRT1po"
  },
  {
    id: 4,
    name: "AA Batteries",
    category: "Utility",
    quantity: 2,
    targetQuantity: 12,
    unit: "ct",
    // No image for battery in generic HTML, using placeholder or the gradient div logic if needed. 
    // But for simplicity in React card, I'll omit image to test fallback or use a placeholder url.
  },
  {
    id: 5,
    name: "Coffee Beans",
    category: "Pantry",
    quantity: 1.5,
    targetQuantity: 2,
    unit: "kg",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBzB66gLZCKttB3jb66EELbLmGI902UUlvCjyI8zuvwYz7jyR8VK2PgLPHkkJThdhn0Uq8fgG6QnzUmLh9RTCZYoNKQtV-5zK_kjvykvhj1d8NqlltOMF73BT6kJUSNVS1ueLTC8OIewo25OAqTnwPLZHnItGdm4desg23qaIf9BiK_LkAQQBz_9g_mVu7ipRVCWwdLDsQaSxld9EIVUA9-6aSneYdrqXG_gp-js5_1-11UYT7tqp0gh_5bDUnWUeNy0ywVvcAGQ1U"
  },
  {
    id: 6,
    name: "Hand Soap",
    category: "Bathroom",
    quantity: 0.5,
    targetQuantity: 3,
    unit: "btls",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBRcbUHDgd5kWI3Bsv-dg7OoTWdlyiAZ_l-Mb4r4JoJK_oTir4n9ooOlPbNpaRmbpqCR2vWCi6e7uj2JkQUdpSxdbjmjG0PaIZIkVYDzCfcYppAi-DOSTY24RCkvdwn7saqrahhmpCQ5KAHzYDEWdI9w-Y_zZ7V0-e66cEyzLoQwJYR_TKVH0jS7i4pkTcsQRzvHMi7y_t0VqRNZio7i5SjV_c6l0tpH-g1LQmyPWbW3eBl903wxGU4FGz5-rkBecVEniBADh9QRTI"
  }
];