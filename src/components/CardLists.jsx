import { Card, CardContent, CardFooter } from "./ui/card";
import { Link } from "react-router-dom";
import { getRecord } from "@/lib/api";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { ChevronRight } from "lucide-react";
import { StarRates } from "./StarRates";

export const CardLists = ({ record }) => {
  const renderBadge = (status) => {
    if (status) {
      return <Badge className="bg-green-200 text-green-700">Open now</Badge>;
    } else {
      return <Badge className="bg-red-200 text-red-700">Closed</Badge>;
    }
  };

  return (
    <div className="grid sm:grid-cols-1 md:grid-cols-4 gap-4">
      {record.map((item, i) => (
        <Card key={i}>
          <CardContent>
            <div className="space-y-2">
              <img
                src={item.img}
                alt="Image"
                className="object-cover w-full h-48 rounded-md"
              />
              <h1 className="text-base font-medium text-gray-600">
                {item.name}
              </h1>
              {/* Rating */}
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600">{item.rating}</span>
                <StarRates rating={item.rating} />
              </div>
              {/* Price Rating and Status */}
              <div className="flex items-center justify-between">
                <div className="flex gap-2 items-center">
                  <h1>{item.cuisine}</h1>
                  <span>-</span>
                  <h1>{item.price_range}</h1>
                </div>
                {renderBadge(item.is_open)}
              </div>
            </div>
          </CardContent>
          <CardFooter className="justify-end">
            <Link to={item.id}>
              <Button className="cursor-pointer flex items-center gap-2">
                Learn More
                <ChevronRight />
              </Button>
            </Link>
          </CardFooter>
        </Card>
      ))}
    </div>
  );
};
