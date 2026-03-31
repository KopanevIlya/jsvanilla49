let URL = "https://api.npoint.io/717f674c727bdca6f449"

class ItemGood{
    constructor(id,name,color,price){
        this.id = id,
        this.name = name,
        this.color = color,
        this.price = price
    }

    itemRender(){
        return`<div class="item" id="${this.id}">
                    <h1>${this.name}</h1>
                    <h2>${this.color}</h2>
                    <h2>${this.price} руб</h2>
                </div>`
    }
}

class Goods{
    constructor(){
        this.goods = [];
    }

    async fetchGoods(){
        let response = await fetch(URL);
        let catalog = await response.json();
        this.goods = catalog;
    }

    render(){
        let listHTML = '';
        this.goods.forEach((i)=>{
            let itemGood = new ItemGood(i.id, i.name, i.color, i.price)
            listHTML+=itemGood.itemRender()
        })

        document.querySelector(".list").innerHTML = listHTML

    }
}

let init = async()=>{
let list = new Goods;
await list.fetchGoods();
list.render();

}


window.onload = init