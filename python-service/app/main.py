from fastapi import FastAPI
from pydantic import BaseModel, Field
from decimal import Decimal
from typing import List

app = FastAPI(title="MarketSphere Domain Service", version="1.0.0")

class OrderLine(BaseModel):
    unit_price: Decimal = Field(ge=0)
    quantity: int = Field(gt=0)

class OrderCalculation(BaseModel):
    items: List[OrderLine]
    shipping: Decimal = Field(default=Decimal("0"), ge=0)
    discount: Decimal = Field(default=Decimal("0"), ge=0)

@app.get("/health")
def health():
    return {"status": "ok", "service": "marketsphere-python"}

@app.post("/calculate/order-total")
def calculate_order_total(payload: OrderCalculation):
    subtotal = sum((line.unit_price * line.quantity for line in payload.items), Decimal("0"))
    discount = min(payload.discount, subtotal)
    total = subtotal - discount + payload.shipping
    return {"subtotal": str(subtotal), "discount": str(discount), "shipping": str(payload.shipping), "total": str(total)}
