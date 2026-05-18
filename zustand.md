Voici un cours complet sur Zustand, une bibliothèque de gestion d'état pour React devenue très populaire grâce à sa simplicité et ses performances.

---

## 1. Qu'est-ce que Zustand ?

Zustand (qui signifie "état" en allemand) est une solution de gestion d'état minimaliste pour React. Contrairement à Redux, elle ne nécessite presque pas de code boilerplate et repose sur une API simple basée sur les hooks .

**Pourquoi l'utiliser ?**
- **Simple et non-opinionée** : Pas de reducers, d'actions types ou de providers obligatoires
- **Performante** : Les composants ne se ré-affichent que lorsque l'état qu'ils utilisent change
- **Légère** : La bibliothèque fait environ 3kB
- **Flexible** : Fonctionne aussi bien avec du state simple que des structures complexes
- **Pas de `Provider`** : Contrairement à Context API, vous pouvez utiliser votre store directement

Selon le State of React 2024, Zustand est utilisé par 42% des développeurs React, en hausse par rapport à 2023 .

## 2. Installation

```bash
npm install zustand
# ou
yarn add zustand
```

## 3. Premier Store

Un store Zustand est créé avec la fonction `create`. C'est un hook que vous pouvez utiliser directement dans vos composants .

```javascript
import { create } from 'zustand';

const useBearStore = create((set) => ({
  // État initial
  bears: 0,
  
  // Actions
  increasePopulation: () => set((state) => ({ bears: state.bears + 1 })),
  removeAllBears: () => set({ bears: 0 }),
}));
```

**Points clés :**
- `set` est utilisé pour mettre à jour l'état
- Par défaut, `set` fusionne les nouvelles valeurs avec l'état existant
- Les actions peuvent être synchrones ou asynchrones

## 4. Utilisation dans les Composants

```javascript
function BearCounter() {
  // Sélectionner uniquement la partie d'état nécessaire
  const bears = useBearStore((state) => state.bears);
  return <h1>{bears} ours autour d'ici...</h1>;
}

function Controls() {
  // Sélectionner uniquement l'action nécessaire
  const increasePopulation = useBearStore((state) => state.increasePopulation);
  return <button onClick={increasePopulation}>Ajouter un ours</button>;
}
```

**⚠️ Important** : Pour éviter des re-rendus inutiles, ne sélectionnez jamais tout l'état d'un coup sauf si nécessaire  :

```javascript
// ❌ À éviter - le composant se re-affiche à chaque changement d'état
const state = useBearStore();

// ✅ À privilégier - ne s'affiche que lorsque 'bears' change
const bears = useBearStore((state) => state.bears);
```

## 5. Sélection Multiple d'État

Pour sélectionner plusieurs valeurs d'un coup sans causer de re-rendus excessifs, utilisez `useShallow`  :

```javascript
import { useShallow } from 'zustand/react/shallow';

const useBearStore = create((set) => ({
  nuts: 0,
  honey: 0,
  treats: {},
}));

// Avec un objet
const { nuts, honey } = useBearStore(
  useShallow((state) => ({ nuts: state.nuts, honey: state.honey }))
);

// Avec un tableau
const [nuts, honey] = useBearStore(
  useShallow((state) => [state.nuts, state.honey])
);
```

## 6. État Asynchrone

Zustand gère très bien les opérations asynchrones  :

```javascript
const useFishStore = create((set) => ({
  fishies: {},
  loading: false,
  error: null,
  
  fetch: async (pond) => {
    set({ loading: true });
    try {
      const response = await fetch(pond);
      const data = await response.json();
      set({ fishies: data, loading: false });
    } catch (error) {
      set({ error, loading: false });
    }
  },
}));
```

## 7. Accès à l'État depuis les Actions

Parfois, une action a besoin de lire l'état actuel. Utilisez `get`  :

```javascript
const useSoundStore = create((set, get) => ({
  sound: 'grunt',
  volume: 50,
  
  playSound: () => {
    const currentSound = get().sound;
    const currentVolume = get().volume;
    console.log(`Lecture de ${currentSound} au volume ${currentVolume}`);
  },
  
  changeVolume: (newVolume) => set({ volume: newVolume }),
}));
```

## 8. Remplacer Complètement l'État

Par défaut, `set` fusionne les changements avec l'état existant. Pour remplacer complètement l'état, passez `true` comme second argument  :

```javascript
const useStore = create((set) => ({
  salmon: 1,
  tuna: 2,
  
  // Fusion par défaut (conserve salmon et tuna)
  updateSalmon: () => set({ salmon: 3 }),
  
  // Remplacement complet (perd salmon et tuna)
  reset: () => set({}, true),
}));
```

## 9. Objets Imbriqués

La mise à jour d'objets imbriqués nécessite de recréer l'imbrication  :

```javascript
const useUserStore = create((set) => ({
  user: {
    profile: {
      name: 'John Doe',
      age: 30,
    },
    settings: {
      theme: 'dark',
      notifications: true,
    },
  },
  
  updateUserName: (newName) => set((state) => ({
    user: {
      ...state.user,
      profile: {
        ...state.user.profile,
        name: newName,
      },
    },
  })),
}));
```

**Alternative avec Immer** (plus simple)  :

```javascript
import { produce } from 'immer';

const useUserStore = create((set) => ({
  user: { profile: { name: 'John' }, settings: { theme: 'dark' } },
  
  updateUserName: (newName) => set(
    produce((state) => {
      state.user.profile.name = newName;
    })
  ),
}));
```

## 10. Middlewares

### Middleware Persist (persistance locale)

Pour sauvegarder l'état dans `localStorage` ou `sessionStorage`  :

```javascript
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

const useCartStore = create(
  persist(
    (set, get) => ({
      items: [],
      addItem: (item) => set((state) => ({ 
        items: [...state.items, item] 
      })),
      clearCart: () => set({ items: [] }),
    }),
    {
      name: 'cart-storage', // clé unique dans localStorage
      storage: createJSONStorage(() => sessionStorage), // optionnel, défaut localStorage
    }
  )
);
```

### Middleware Immer

Pour des mutations d'état plus intuitives  :

```javascript
import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';

const useStore = create(
  immer((set) => ({
    bees: 0,
    addBees: (by) => set((state) => {
      state.bees += by; // Mutation directe !
    }),
  }))
);
```

## 11. Pattern des Slices

Pour les applications de taille moyenne à grande, organisez votre store en slices  :

```javascript
// slice pour les ours
const bearsSlice = (set) => ({
  bears: 0,
  addBear: () => set((state) => ({ bears: state.bears + 1 })),
});

// slice pour les poissons
const fishSlice = (set) => ({
  fish: 0,
  addFish: () => set((state) => ({ fish: state.fish + 1 })),
});

// Store combiné
const useStore = create((...args) => ({
  ...bearsSlice(...args),
  ...fishSlice(...args),
}));
```

## 12. Accès Hors Composant

Parfois, vous devez accéder ou modifier l'état en dehors des composants React  :

```javascript
// Accès non-réactif à l'état actuel
const currentBears = useBearStore.getState().bears;

// Modification d'état depuis l'extérieur
useBearStore.setState({ bears: 10 });

// Abonnement aux changements
const unsubscribe = useBearStore.subscribe((state) => {
  console.log('L\'état a changé :', state);
});

// Pour se désabonner
unsubscribe();
```

## 13. Bonnes Pratiques

1. **Un store par domaine** : Créez des stores séparés pour des fonctionnalités indépendantes (ex: `useAuthStore`, `useCartStore`) 

2. **Sélection précise** : Toujours sélectionner uniquement les données nécessaires

3. **Actions colocalisées** : Gardez les actions près des données qu'elles modifient

4. **Utilisez TypeScript** : Zustand offre un excellent support TypeScript

5. **Persistance sélective** : Utilisez `persist` seulement pour les données qui doivent survivre au rechargement

6. **Séparez données serveur et client** : Préférez TanStack Query pour les données API et Zustand pour l'état UI 

## Exemple Complet : Panier d'Achat

Voici un exemple concret de panier d'achat avec persistance  :

```javascript
// store/cartStore.js
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useCartStore = create(
  persist(
    (set, get) => ({
      items: [],
      
      addItem: (product) => {
        const items = get().items;
        const existingItem = items.find(i => i.id === product.id);
        
        const updatedItems = existingItem
          ? items.map(i => i.id === product.id
              ? { ...i, quantity: i.quantity + 1 }
              : i)
          : [...items, { ...product, quantity: 1 }];
          
        set({ items: updatedItems });
      },
      
      removeItem: (id) => {
        const items = get().items.filter(i => i.id !== id);
        set({ items });
      },
      
      updateQuantity: (id, quantity) => {
        if (quantity <= 0) {
          return get().removeItem(id);
        }
        const items = get().items.map(i =>
          i.id === id ? { ...i, quantity } : i
        );
        set({ items });
      },
      
      totalPrice: () => {
        return get().items.reduce(
          (total, item) => total + item.price * item.quantity, 
          0
        );
      },
      
      clearCart: () => set({ items: [] }),
    }),
    { name: 'shopping-cart' }
  )
);
```

Zustand combine la simplicité de Context API avec les performances d'une solution de gestion d'état professionnelle, le tout dans un package extrêmement léger ! 🐻