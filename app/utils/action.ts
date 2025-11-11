"use server"

import {refresh} from "next/cache"
export const addProduct = async (form: { title: string; description: string; price: string; image: string }) => {
  

    console.log({ title: form.title,
         description: form.description,
         price: parseFloat(form.price),
         image: form.image });
}

refresh();
