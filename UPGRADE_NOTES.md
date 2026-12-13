# What was added (admin + customer accounts, fully connected)

## How people sign in
| Who | Where | How the account is created |
|---|---|---|
| Customer | `/#/signup`, then `/#/login` | They sign up themselves |
| Admin | **Admin** button in the header (or `/#/admin/login`) | NOT self-service. Created with `npm run seed:admin -- <user> <password>` (first admin) or by an existing admin in **Admin panel > Admins** |

Customer tokens never work on admin routes (the server checks the role in the token).
Old admin sessions from before this update stop working once; just log in again.

## How the two sides are connected
- **Products**: admin adds/edits price, stock, image, "show on website" -> public Products page shows price/stock and an **Add to cart** button.
- **Orders**: customer adds to cart -> logs in -> places order (cash on delivery) -> stock is reduced -> order appears in **Admin > Orders** and in the customer's **My Orders**.
- **Status**: admin changes Pending / Processing / Delivered / Cancelled -> the customer sees it in My Orders. Customer can cancel Pending orders. Any cancellation returns stock.
- **Customers**: every signup appears in **Admin > Customers** with order count, total spent and order history.
- **Enquiries**: Contact form saves to the database (email is a bonus). If the sender is logged in, the enquiry is linked to them, and the admin's **Reply** shows in their **My Enquiries**. Internal notes stay private.
- **Website Content**: homepage title/subtitle, About text, phone/email/address (Footer + Contact page), Banners (home page) and Gallery photos are all read from the admin settings.
- **Dashboard**: live totals, pending orders, new enquiries, low-stock list, 6-month sales (cancelled orders excluded).

## Environment (backend/.env)
MONGO_URI, JWT_SECRET, CLIENT_URL, CONTACT_RECEIVER_EMAIL, SMTP_HOST/PORT/USER/PASS  (see .env.example)
Frontend: VITE_API_BASE_URL (frontend/.env)

## Run
    cd backend  && npm install && npm run dev
    cd frontend && npm install && npm run dev


# Order flow (Cash on Delivery, no online payment)
1. **Customer** - Dashboard > **Order Items** (or the public Products page): pick quantity > **Add to cart** > **Cart** > enter delivery address > **Place order**. Stock is reserved at that moment.
2. **Admin** - **Orders** page shows the new order automatically (refreshes every 30 s): customer, phone, full delivery address, items, total.
   - **Accept order** -> Processing
   - **Send for delivery** -> Out for Delivery (optional delivery note, e.g. delivery person / expected time, shown to the customer)
   - **Mark as delivered** -> Delivered
   - **Print delivery slip** for the delivery person; **Cancel order** returns items to stock (a delivered order can't be cancelled)
3. **Customer** - **My Orders** shows a progress tracker (Placed > Preparing > On the way > Delivered) plus the dispatch note. A customer can still cancel while the order is Pending.
Existing orders keep working; no database migration is needed.
