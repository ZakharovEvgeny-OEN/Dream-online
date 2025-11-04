
import React, { useEffect, useState } from "react";
import type { Product } from "../types/Product";
type Props={
 onAdd:(p: Product) => void ;
 setUser:React.Dispatch<React.SetStateAction<string | null>>;  
}

export function AdminUpload({ onAdd,setUser }: Props) {
const [title, setTitle] = useState("");
const [price, setPrice] = useState(0);
const [oldPrice, setOldPrice] = useState<number | undefined>(undefined);
const [description, setDescription] = useState("");
const [rating, setRating] = useState(4);
const [reviews, setReviews] = useState(0);
const [imageURL, setImageURL] = useState("");
const [filePreview, setFilePreview] = useState<string | null>(null);
const[category,setCategory]=useState("");


useEffect(() => {
// clear preview if imageURL set
if (imageURL) setFilePreview(null);
}, [imageURL]);


const handleFile = (f?: File) => {
if (!f) return;
const reader = new FileReader();
reader.onload = () => setFilePreview(String(reader.result));
reader.readAsDataURL(f);
};


const submit = (e?: React.FormEvent) => {
e?.preventDefault();
if (!title || !price || !category) return alert("Введите название и цену и категорию");
const id = "p-" + Date.now();
const image = filePreview || imageURL || "https://via.placeholder.com/400";
const product: Product = {
    id,
    title,
    price,
    oldPrice: oldPrice && oldPrice > 0 ? oldPrice : undefined,
    description,
    rating,
    reviews,
    image,
    category: ""
};

onAdd(product);
// reset
setTitle(""); setPrice(0); setOldPrice(undefined); setDescription(""); setRating(4); setReviews(0); setImageURL(""); setFilePreview(null);setCategory("");
};
const categories = ["Одежда", "Обувь", "Аксессуары", "Косметика", "Техника"];
return (
<section className="admin-upload">
<h3>Инструмент загрузки товаров (быстро)</h3>
<form onSubmit={submit} className="upload-form">
<div className="row">
<input placeholder="Название" value={title} onChange={e=>setTitle(e.target.value)} />
<input placeholder="Цена" type="number" value={price} onChange={e=>setPrice(Number(e.target.value))} />
<input placeholder="Старая цена (опционально)" type="number" value={oldPrice ?? ''} onChange={e=>setOldPrice(e.target.value ? Number(e.target.value) : undefined)} />
<select name="category" value={category} onChange={e=>setCategory(e.target.value)} required>
        <option value="">Выберите категорию</option>
        {categories.map((cat) => (
          <option key={cat} value={cat}>
            {cat}
          </option>
        ))}
      </select>
</div>
<div className="row">
<input placeholder="Image URL (или загрузите файл ниже)" value={imageURL} onChange={e=>setImageURL(e.target.value)} />
</div>
<div className="row file-row">
<input type="file" accept="image/*" onChange={e=>handleFile(e.target.files?.[0])} />
{filePreview ? <img className="preview" src={filePreview} alt="preview" /> : null}
</div>
<div className="row">
<textarea placeholder="Описание" value={description} onChange={e=>setDescription(e.target.value)} />
</div>
<div className="row small">
<input placeholder="Рейтинг (0-5)" type="number" min={0} max={5} step={0.1} value={rating} onChange={e=>setRating(Number(e.target.value))} />
<input placeholder="Отзывы" type="number" value={reviews} onChange={e=>setReviews(Number(e.target.value))} />
</div>
<div className="row">
<button className="primary" type="submit">Добавить товар</button>

</div>
</form>
<button  onClick={()=>setUser(null)}>выйти</button>
</section>

);
}