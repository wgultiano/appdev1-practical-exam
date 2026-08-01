import ItemCard from './ItemCard'
import Separator from './Separator'


function ItemList () {
    return (
    <section>
      <ItemCard title="Blue Planet" description="Blue Planet is a completely spherical gem which holds a brilliant blue color." />
      <Separator />

      <ItemCard title="Paladin's Necklace" description="A mystical necklace that grants the wearer the power of a paladin." />
      <Separator />

      <ItemCard title="Plot of Beach" description="It is one of the game's 100 designated slot cards and is required for a player to complete the game." />
    </section>
    )
}

export default ItemList