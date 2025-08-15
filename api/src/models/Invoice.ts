import { Schema, Types, model } from 'mongoose';

export interface ILineItem { name: string; qty: number; rate: number; total: number; gst: number; }
export interface IInvoice { user: Types.ObjectId; items: ILineItem[]; subTotal: number; gstTotal: number; grandTotal: number; date: Date; }

const line = new Schema<ILineItem>(
  { name: String, qty: Number, rate: Number, total: Number, gst: Number },
  { _id: false }
);

const schema = new Schema<IInvoice>(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    items: [line],
    subTotal: Number,
    gstTotal: Number,
    grandTotal: Number,
    date: { type: Date, default: () => new Date() }
  },
  { timestamps: true }
);

export default model<IInvoice>('Invoice', schema);
