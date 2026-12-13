export type MyOrder = {
  _id: string;
  createdAt: string;
  status: string;
  total: number;
  address: string;
  note: string;
  paymentMethod: string;
  items: { name: string; quantity: number; price: number }[];
  dispatchNote?: string;
  dispatchedAt?: string;
  deliveredAt?: string;
};

export type MyEnquiry = {
  _id: string;
  createdAt: string;
  message: string;
  status: string;
  reply: string;
};
