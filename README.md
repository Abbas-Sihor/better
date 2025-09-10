# Better.com Replica – Next.js Application

This project is a **replica of [Better.com](https://better.com)**, built using **React, Next.js, Tailwind CSS, and Shadcn UI components**.  
It replicates the design, layout, and functionality of the key pages from Better.com.  

> Note: This is not a 100% replica. Due to time constraints and design differences, some parts may not be identical, but I have tried my best to stay close to the original.

---

##  Tech Stack

- **Next.js** – Framework for server-side rendering and routing  
- **React.js** – UI library  
- **Tailwind CSS** – Styling framework for responsive design  
- **Shadcn UI** – Pre-built, accessible UI components  


---

## 📌 Features

1. **Replicated Pages**
   - **Home**: [`/`](https://better.com)  
   - **About Us**: [`/about-us`](https://better.com/about-us/)  
   - **Start**: [`/start`](https://better.com/start)  
   - **Mortgage Calculator**: [`/mortgage-calculator`](https://better.com/mortgage-calculator?taxes=265&zip=421005)

2. **Routing**
   - Implemented with **Next.js App Router**  
   - Navigation between the four pages  

3. **Interactive Components**
   - Fully functional **Mortgage Calculator** with dynamic calculations  
   - Forms and user inputs where applicable  

4. **Responsive Design**
   - Works across desktop, tablet, and mobile  
   - Layout mostly replicates Better.com’s responsive behavior  


## Limitations

1. Not a 100% replica – Due to time constraints, some details differ from Better.com.

2. Header responsiveness – On mobile, sub-menu dropdowns were simplified/removed. 
Ideally, these would be redesigned as a slider menu with all sub-options.

3. First-time start page – Attempted to redirect new users to /start when app first loads , but unfortunately it is not working solution.

4. Design accuracy – Some sections aren’t pixel-perfect compared to Better.com.

**These limitations exist mainly because I was already late on submission. With more time, I could have fully fixed and polished them.**


---



This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.js`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
