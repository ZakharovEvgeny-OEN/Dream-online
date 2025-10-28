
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
if (!title || !price) return alert("Введите название и цену");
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
};
onAdd(product);
// reset
setTitle(""); setPrice(0); setOldPrice(undefined); setDescription(""); setRating(4); setReviews(0); setImageURL(""); setFilePreview(null);
};


return (
<section className="admin-upload">
<h3>Инструмент загрузки товаров (быстро)</h3>
<form onSubmit={submit} className="upload-form">
<div className="row">
<input placeholder="Название" value={title} onChange={e=>setTitle(e.target.value)} />
<input placeholder="Цена" type="number" value={price} onChange={e=>setPrice(Number(e.target.value))} />
<input placeholder="Старая цена (опционально)" type="number" value={oldPrice ?? ''} onChange={e=>setOldPrice(e.target.value ? Number(e.target.value) : undefined)} />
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