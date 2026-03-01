export interface Product {
    id: string;
    name: string;
    category: 'Tools' | 'Materials' | 'Side Quest';
    price: number;
    image: string;
    description: string;
    questTag?: string; // e.g., "Backyard Deck Upgrade"
}

export const products: Product[] = [
    {
        id: '1',
        name: 'Industrial Hammer Drill',
        category: 'Tools',
        price: 249.99,
        image: '/products/drill.png',
        description: 'High-torque 18V hammer drill for heavy-duty masonry work.'
    },
    {
        id: '2',
        name: 'Smart Home Hub Bundle',
        category: 'Side Quest',
        price: 599.00,
        image: '/products/smart-home.png',
        description: 'Everything you need for the "Smart Home Overhaul" quest.',
        questTag: 'Smart Home Overhaul'
    },
    {
        id: '3',
        name: 'Premium Cedar Plank Set',
        category: 'Materials',
        price: 89.50,
        image: '/products/wood.png',
        description: 'Sustainably sourced cedar for high-end outdoor projects.'
    },
    {
        id: '4',
        name: 'Backyard Deck Upgrade Kit',
        category: 'Side Quest',
        price: 1250.00,
        image: '/products/deck-kit.png',
        description: 'Level up your exterior with this all-in-one upgrade bundle.',
        questTag: 'Backyard Deck Upgrade'
    },
    {
        id: '5',
        name: 'Precision Laser Level',
        category: 'Tools',
        price: 159.00,
        image: '/products/level.png',
        description: '360-degree self-leveling laser for perfect alignments.'
    },
    {
        id: '6',
        name: 'Pro Concrete Mixer',
        category: 'Tools',
        price: 899.99,
        image: '/products/mixer.png',
        description: 'Heavy-duty electric mixer for large scale contractor work.'
    }
];
