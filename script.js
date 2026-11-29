
const products = [
 {id:1,name:'Presépio',category:'Natal',price:60,image:'assets/presepio.jpg',description:'Peça decorativa impressa em 3D.',dimensions:'A confirmar',colors:['Areia','Rosa'],variants:[{name:'Areia',images:['assets/presepio.jpg']},{name:'Rosa',images:['assets/presepio-rosa.jpg']}]},
 {id:2,name:'Porsche GT3',category:'Porta-Chaves',price:130,image:'assets/porsche-gt3.png',description:'Porta-chaves com visual inspirado no Porsche GT3.',dimensions:'A confirmar',colors:[]},
 {id:4,name:'Mapa Dust 2',category:'Mundo Gamer',price:70,image:'assets/dust2.jpg',description:'Mapa decorativo inspirado no cenário Dust 2 de CS2.',dimensions:'A confirmar',colors:[]},
 {id:5,name:'Mapa Mirage',category:'Mundo Gamer',price:70,image:'assets/mirage.jpg',description:'Mapa decorativo inspirado no cenário Mirage de CS2.',dimensions:'A confirmar',colors:[]},
 {id:6,name:'Faca Kukri',category:'Mundo Gamer',price:50,image:'assets/kukri.jpg',description:'Peça decorativa inspirada na faca Kukri do universo gamer.',dimensions:'A confirmar',colors:[]},
 {id:7,name:'Santa Ceia',category:'Artigos Religiosos',price:90,image:'assets/santa-ceia.jpg',description:'Peça decorativa religiosa impressa em 3D.',dimensions:'A confirmar',colors:[]},
 {id:8,name:'Porta-terço 1',category:'Artigos Religiosos',price:70,image:'assets/porta-terco-1-cinza.jpeg',description:'Porta-terço decorativo em formato de coração, com imagem de Nossa Senhora e espaço para acomodar o terço.',dimensions:'A confirmar',colors:['Cinza','Branco mármore','Rosa-claro','Branco'],variants:[
  {name:'Cinza',images:['assets/porta-terco-1-cinza.jpeg']},
  {name:'Branco',images:['assets/porta-terco-1-branco.jpeg']},
  {name:'Branco mármore',images:['assets/porta-terco-1-marmore.jpeg']},
  {name:'Rosa-claro',images:['assets/porta-terco-1-rosa.jpeg']}
 ]},
 {id:9,name:'Porta-terço 2',category:'Artigos Religiosos',price:60,image:'assets/porta-terco-2.jpg',description:'Porta-terço decorativo.',dimensions:'A confirmar',colors:[]},

 {id:11,name:'Mascote Flamengo',category:'Mascotes times',price:160,image:'assets/flamengo.jpg',note:'Valor por unidade',description:'Mascote de time impresso em 3D.',dimensions:'A confirmar',colors:[]},
 {id:10,name:'Mascote Palmeiras',category:'Mascotes times',price:160,image:'assets/palmeiras.jpg',note:'Valor por unidade',description:'Mascote de time impresso em 3D.',dimensions:'A confirmar',colors:[]},
 {id:13,name:'Mascote Vasco',category:'Mascotes times',price:160,image:'assets/vasco.jpg',note:'Valor por unidade',description:'Mascote de time impresso em 3D.',dimensions:'A confirmar',colors:[]},
 {id:12,name:'Mascote Botafogo',category:'Mascotes times',price:160,image:'assets/botafogo.jpg',note:'Valor por unidade',description:'Mascote de time impresso em 3D.',dimensions:'A confirmar',colors:[]},

 {id:14,name:'Produto personalizado',category:'Personalizados',price:null,images:['assets/personalizado-1.jpeg','assets/personalizado-2.jpeg'],image:'assets/personalizado-1.jpeg',note:'Sob orçamento',description:'Conte sua ideia e solicite um orçamento personalizado.',dimensions:'Definidas conforme o projeto',colors:[]},
 {id:15,name:'Kit Natalino',category:'Natal',price:85,image:'assets/kit-natal.jpg',description:'Kit decorativo de Natal com Papai Noel, pinguim e árvore natalina em uma bandeja.',dimensions:'A confirmar',colors:[]},
 {id:16,name:'Kit Feliz Natal',category:'Natal',price:70,image:'assets/kit-natal-2.jpg',description:'Kit decorativo de Natal com enfeite Feliz Natal e presente em uma bandeja.',dimensions:'A confirmar',colors:[]},
 {id:17,name:'Kit Natalino – 6 Bonecos + 2 Bandejas',category:'Natal',price:170,image:'assets/kit-natal-3.jpg',description:'Kit decorativo de Natal com 6 bonecos e 2 bandejas.',dimensions:'A confirmar',colors:[]}
];

// Para ativar um cupom exclusivo, preencha couponCode e discountPercent no produto correspondente.
const categories=['Todos','Natal','Mascotes times','Artigos Religiosos','Itens para casa','Mundo Gamer','Decoração','Porta-Chaves','Personalizados'];
let active='Todos',cart=[];
const money=n=>n.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
const filters=document.querySelector('#filters'),grid=document.querySelector('#products'),search=document.querySelector('#search');

function ensureDetailModal(){
 if(document.querySelector('#product-modal')) return;
 const modal=document.createElement('div'); modal.id='product-modal'; modal.className='product-modal'; modal.hidden=true;
 modal.innerHTML=`<section class="product-modal-panel" role="dialog" aria-modal="true" aria-labelledby="detail-name">
 <button class="detail-close" id="detail-close" aria-label="Fechar">×</button>
 <div class="detail-layout"><div class="detail-photo-wrap" id="detail-photo-wrap"><img id="detail-photo" alt=""></div>
 <div class="detail-content"><span class="tag" id="detail-category"></span><h2 id="detail-name"></h2><div class="detail-price" id="detail-price"></div>
 <p class="detail-description" id="detail-description"></p><div class="detail-spec"><b>Dimensões</b><span id="detail-dimensions"></span></div>
 <label class="detail-label" for="detail-color">Cor / opção</label><select id="detail-color"><option value="">Consultar disponibilidade</option></select>
 <label class="detail-label" for="detail-qty">Quantidade</label><div class="quantity-picker">
  <div class="quantity-buttons">
    <button type="button" data-qty="1">1</button>
    <button type="button" data-qty="2">2</button>
    <button type="button" data-qty="3">3</button>
    <button type="button" data-qty="4">4</button>
    <button type="button" data-qty="5">5</button>
  </div>
  <input id="detail-qty" type="number" min="1" value="1" placeholder="Outra quantidade">
</div>
 <div class="coupon-area"><label class="detail-label" for="detail-coupon">Cupom deste produto</label><div class="coupon-row"><input id="detail-coupon" type="text" placeholder="Digite seu cupom"><button id="apply-coupon" type="button">Aplicar</button></div><small id="coupon-feedback">Cupons válidos são específicos para cada produto.</small></div>
 <div class="detail-total"><span>Total deste produto</span><strong id="detail-total"></strong></div><button class="primary full" id="detail-add">Adicionar ao carrinho</button>
 </div></div></section>`;
 document.body.appendChild(modal);
 modal.querySelectorAll('[data-qty]').forEach(button=>{
  button.addEventListener('click',()=>{
    const input=modal.querySelector('#detail-qty');
    input.value=button.dataset.qty;
    input.dispatchEvent(new Event('input',{bubbles:true}));
    modal.querySelectorAll('[data-qty]').forEach(b=>b.classList.toggle('active',b===button));
  });
 });
 modal.querySelector('#detail-qty').addEventListener('input',()=>{
  const input=modal.querySelector('#detail-qty');
  modal.querySelectorAll('[data-qty]').forEach(b=>b.classList.toggle('active',b.dataset.qty===input.value));
 });
 const close=()=>{modal.hidden=true;document.body.style.overflow=''};
 modal.addEventListener('click',e=>{if(e.target===modal)close()});
 modal.querySelector('#detail-close').onclick=close;
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!modal.hidden)close()});
}

let selectedProduct=null,appliedDiscount=0;

function openProduct(id){
 ensureDetailModal(); selectedProduct=products.find(p=>p.id===id); if(!selectedProduct)return; appliedDiscount=0;
 const modal=document.querySelector('#product-modal'),p=selectedProduct;

 const photoWrap=document.querySelector('#detail-photo-wrap');
 const productImages=p.images||[p.image].filter(Boolean);
 if(productImages.length>1){
  photoWrap.style.display='grid';
  photoWrap.style.gridTemplateColumns='repeat(2,minmax(0,1fr))';
  photoWrap.style.gap='12px';
  photoWrap.innerHTML=productImages.map((src,i)=>`<img ${i===0?'id="detail-photo"':''} src="${src}" alt="${p.name} - exemplo ${i+1}" style="width:100%;height:100%;min-height:260px;object-fit:contain;border-radius:12px;">`).join('');
 }else{
  photoWrap.removeAttribute('style');
  photoWrap.innerHTML='<img id="detail-photo" alt="">';
  document.querySelector('#detail-photo').src=p.image||'';
  document.querySelector('#detail-photo').alt=p.name;
 }

 document.querySelector('#detail-category').textContent=p.category;
 document.querySelector('#detail-name').textContent=p.name;
 document.querySelector('#detail-price').textContent=p.price===null?'Sob orçamento':money(p.price);
 document.querySelector('#detail-description').textContent=p.description||'Descrição em atualização.';
 document.querySelector('#detail-dimensions').textContent=p.dimensions||'A confirmar';

 const color=document.querySelector('#detail-color');
 const variants=p.variants||[];
 color.innerHTML=variants.length?variants.map((v,i)=>`<option value="${v.name}" ${i===0?'selected':''}>${v.name}</option>`).join(''):'<option value="">Consultar disponibilidade</option>'+(p.colors||[]).map(c=>`<option>${c}</option>`).join('');
 const updateVariantImage=()=>{
  const variant=(p.variants||[]).find(v=>v.name===color.value);
  const image=variant?.images?.[0]||p.image;
  const detailPhoto=document.querySelector('#detail-photo');
  if(detailPhoto)detailPhoto.src=image||'';
 };
 color.onchange=updateVariantImage;
 if(productImages.length===1)updateVariantImage();

 document.querySelector('#detail-qty').value=1;
 document.querySelector('#detail-coupon').value='';
 document.querySelector('#coupon-feedback').textContent='Cupons válidos são específicos para cada produto.';
 document.querySelector('#detail-total').textContent=p.price===null?'Sob orçamento':money(p.price);

 document.querySelector('#apply-coupon').onclick=()=>{
  const code=document.querySelector('#detail-coupon').value.trim().toUpperCase();
  if(p.couponCode && code===p.couponCode.toUpperCase()){
   appliedDiscount=Math.min(100,Math.max(0,Number(p.discountPercent)||0));
   document.querySelector('#coupon-feedback').textContent=`Cupom aplicado: ${appliedDiscount}% de desconto neste produto.`;
  }else{
   appliedDiscount=0;
   document.querySelector('#coupon-feedback').textContent='Cupom inválido para este produto.';
  }
  updateDetailTotal();
 };

 function updateDetailTotal(){
  const qty=Math.max(1,Number(document.querySelector('#detail-qty').value)||1);
  document.querySelector('#detail-total').textContent=p.price===null?'Sob orçamento':money(p.price*qty*(1-appliedDiscount/100));
 }
 document.querySelector('#detail-qty').oninput=updateDetailTotal;

 document.querySelector('#detail-add').onclick=()=>{
  if(p.price===null){
   window.open('https://wa.me/5547997619228?text='+encodeURIComponent('Olá! Gostaria de solicitar um orçamento para '+p.name+'.'),'_blank');
   return;
  }
  const qty=Math.max(1,Number(document.querySelector('#detail-qty').value)||1),unitPrice=p.price*(1-appliedDiscount/100),colorValue=color.value;
  const variant=(p.variants||[]).find(v=>String(v.name||'').trim().toLowerCase()===String(colorValue||'').trim().toLowerCase());
  const selectedImage=variant?.images?.[0]||p.image;
  const key=p.id+'-'+colorValue+'-'+appliedDiscount;
  const item=cart.find(x=>x.key===key);
  if(item){item.qty+=qty;}else{cart.push({...p,key,qty,unitPrice,colorValue,cartImage:selectedImage,discount:appliedDiscount});}
  renderCart();modal.hidden=true;document.body.style.overflow='';
 };
 modal.hidden=false;document.body.style.overflow='hidden';
}

function renderFilters(){
 filters.innerHTML=categories.map(c=>`<button class="filter ${active===c?'active':''}" data-cat="${c}">${c}</button>`).join('');
 filters.querySelectorAll('button').forEach(b=>b.onclick=()=>{active=b.dataset.cat;renderFilters();renderProducts()});
}

function renderProducts(){
 const q=search.value.toLocaleLowerCase('pt-BR');
 const categoryPriority={'Natal':0,'Mascotes times':1,'Artigos Religiosos':2,'Personalizados':4};
 const list=products
  .filter(p=>(active==='Todos'||p.category===active)&&p.name.toLocaleLowerCase('pt-BR').includes(q))
  .sort((a,b)=>(categoryPriority[a.category]??3)-(categoryPriority[b.category]??3));
 grid.innerHTML=list.map(p=>`<article class="product product-clickable" data-detail="${p.id}" tabindex="0" role="button" aria-label="Ver detalhes de ${p.name}"><div class="product-image">${p.images?.length>1?`<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;width:100%;height:100%;padding:6px;box-sizing:border-box">${p.images.map((src,i)=>`<img src="${src}" alt="${p.name} - exemplo ${i+1}" style="width:100%;height:100%;min-width:0;object-fit:cover;border-radius:8px">`).join('')}</div>`:p.image?`<img src="${p.image}" alt="${p.name}">`:`<span class="placeholder">${p.icon||'✦'}</span>`}</div><div class="product-info"><span class="tag">${p.category}</span><h3>${p.name}</h3><div class="price">${p.price===null?'Sob orçamento':money(p.price)}</div>${p.note?`<small style="color:#a7abb4;margin-top:4px">${p.note}</small>`:''}<div class="product-actions"><button class="add" data-add="${p.id}" type="button">${p.price===null?'Consultar':'Ver detalhes'}</button></div></div></article>`).join('')||'<p class="empty">Nenhum produto encontrado nesta busca.</p>';
 grid.querySelectorAll('[data-detail]').forEach(card=>{
  card.onclick=e=>{if(e.target.closest('[data-add]'))return;openProduct(Number(card.dataset.detail))};
  card.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openProduct(Number(card.dataset.detail))}};
 });
 grid.querySelectorAll('[data-add]').forEach(b=>b.onclick=e=>{e.stopPropagation();openProduct(Number(b.dataset.add))});
}

function renderCart(){
 document.querySelector('#cart-count').textContent=cart.reduce((s,p)=>s+p.qty,0);
 document.querySelector('#cart-items').innerHTML=cart.length?cart.map(p=>{
  const variant=(p.variants||[]).find(v=>String(v.name||'').trim().toLowerCase()===String(p.colorValue||'').trim().toLowerCase());
  const image=variant?.images?.[0]||p.cartImage||p.image||'';
  const itemKey=p.key||p.id;
  return `
   <div class="cart-row">
    <img class="cart-product-image" src="${image}" alt="${p.name}">
    <div class="cart-product-info">
     <b>${p.name}</b>
     <small>${p.colorValue||''}</small>
     <small>${money(p.unitPrice||p.price)} por unidade</small>
     <small class="cart-subtotal">Subtotal: ${money((p.unitPrice||p.price)*p.qty)}</small>
     <div class="cart-quantity">
      <button data-cart-qty="${itemKey}" data-delta="-1">−</button>
      <span>${p.qty}</span>
      <button data-cart-qty="${itemKey}" data-delta="1">+</button>
     </div>
    </div>
    <div class="cart-product-price">
     <b>${money(p.qty*(p.unitPrice||p.price))}</b>
     <button class="remove" data-remove="${itemKey}">Remover</button>
    </div>
   </div>
  `;
 }).join(''):'<p class="empty">Seu carrinho está vazio.</p>';

 document.querySelector('#cart-total').textContent=money(cart.reduce((s,p)=>s+(p.unitPrice||p.price)*p.qty,0));
 document.querySelectorAll('[data-cart-qty]').forEach(b=>{
  b.onclick=()=>{
   const item=cart.find(p=>(p.key||String(p.id))===b.dataset.cartQty);
   if(!item)return;
   item.qty=Math.max(1,item.qty+Number(b.dataset.delta));
   renderCart();
  };
 });
 document.querySelectorAll('[data-remove]').forEach(b=>{
  b.onclick=()=>{
   cart=cart.filter(p=>(p.key||String(p.id))!==b.dataset.remove);
   renderCart();
  };
 });
}

const overlay=document.querySelector('#cart-overlay');
document.querySelector('#open-cart').onclick=()=>{overlay.hidden=false;document.body.style.overflow='hidden'};
document.querySelector('#close-cart').onclick=()=>{overlay.hidden=true;document.body.style.overflow=''};
overlay.onclick=e=>{if(e.target===overlay){overlay.hidden=true;document.body.style.overflow=''}};
search.oninput=renderProducts;

document.querySelector('#checkout').onclick=()=>{
 if(!cart.length){alert('Adicione pelo menos um produto ao carrinho.');return;}
 const modal=document.createElement('div');
 modal.className='checkout-overlay';
 modal.innerHTML=`
  <div class="checkout-modal">
   <button class="checkout-close" type="button">&times;</button>
   <h2>Finalizar pedido</h2>
   <p class="checkout-subtitle">Só falta preencher seus dados!</p>
   <label for="checkout-name">Seu nome</label>
   <input id="checkout-name" type="text" placeholder="Digite seu nome">
   <label>Como deseja receber?</label>
   <div class="checkout-options">
    <label class="checkout-option"><input type="radio" name="checkout-delivery" value="1" checked><span>Retirar</span></label>
    <label class="checkout-option"><input type="radio" name="checkout-delivery" value="2"><span>Receber em casa</span></label>
   </div>
   <div id="checkout-address-area" hidden>
    <label for="checkout-address">Endereço completo e CEP</label>
    <textarea id="checkout-address" placeholder="Rua, número, bairro, cidade e CEP"></textarea>
   </div>
   <button class="checkout-submit" type="button">Enviar pedido pelo WhatsApp</button>
  </div>
 `;
 document.body.appendChild(modal);
 const close=()=>{modal.remove();document.body.style.overflow=''};
 document.body.style.overflow='hidden';
 modal.querySelector('.checkout-close').onclick=close;
 modal.addEventListener('click',e=>{if(e.target===modal)close()});
 const addressArea=modal.querySelector('#checkout-address-area');
 modal.querySelectorAll('[name="checkout-delivery"]').forEach(radio=>{
  radio.onchange=()=>{addressArea.hidden=radio.value!=='2'};
 });
 modal.querySelector('.checkout-submit').onclick=()=>{
  const name=modal.querySelector('#checkout-name').value.trim();
  const delivery=modal.querySelector('[name="checkout-delivery"]:checked').value;
  const address=modal.querySelector('#checkout-address').value.trim();
  if(!name){alert('Informe seu nome.');return;}
  if(delivery==='2'&&!address){alert('Informe seu endereço completo e CEP.');return;}
  const lines=cart.map(p=>{
   const unit=p.unitPrice||p.price;
   const subtotal=unit*p.qty;
   return `• ${p.qty}x ${p.name}
${p.colorValue?'Cor: '+p.colorValue+'\n':''}Unitário: ${money(unit)}
Subtotal: ${money(subtotal)}${p.discount?' (cupom '+p.discount+'%)':''}`;
  }).join('\n\n');
  const total=cart.reduce((s,p)=>s+(p.unitPrice||p.price)*p.qty,0);
  const method=delivery==='1'?'Retirada':'Entrega';
  const deliveryInfo=delivery==='1'?'Retirada a combinar':`Endereço: ${address}\nFrete: a combinar`;
  const finalMessage=`Olá! Quero fazer este pedido na DC.3D.LAB!

CLIENTE: ${name}

PEDIDO:
${lines}

TOTAL DOS PRODUTOS: ${money(total)}

FORMA DE RECEBIMENTO: ${method}
${deliveryInfo}

${delivery==='2'?'Por favor, confirme o pedido, o prazo de entrega e o valor do frete. Obrigado!':'Por favor, confirme o pedido e o prazo de retirada. Obrigado!'}`;
  window.open('https://wa.me/5547997619228?text='+encodeURIComponent(finalMessage),'_blank');
  close();
 };
};

document.querySelector('#year').textContent=new Date().getFullYear();
renderFilters();
renderProducts();
renderCart();
