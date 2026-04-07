import { getRecordDetail } from "@/lib/api";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Card, CardContent, CardHeader } from "./ui/card";
import { Skeleton } from "./ui/skeleton";
import { Navbar } from "./layout/Navbar";
import { Rates } from "./Rates";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";

export const Detail = () => {
  const { id } = useParams();
  const [record, setRecord] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      if (id) {
        const data = await getRecordDetail(id);
        setRecord(data);
        setIsLoading(false);
      }
    };

    fetchData();
  }, [id]);

  if (isLoading)
    return (
      <div className="px-14 py-18 flex justify-center">
        <Card className="w-3xl">
          <CardHeader>
            <Skeleton className="h-4 w-2/3" />
            <Skeleton className="h-4 w-1/2" />
          </CardHeader>
          <CardContent>
            <Skeleton className="aspect-video w-full" />
          </CardContent>
        </Card>
      </div>
    );

  if (!record) return <p>data tidak ada</p>;

  return (
    <section className="md:px-32 px-4 py-4 w-full">
      <div className="md:mt-4 md:px-32 py-8 space-y-8">
        <Navbar />
        <section className="mt-4 flex justify-center">
          <img
            src={record.img}
            className="object-cover w-full md:h-72 h-64 rounded-md"
            alt=""
          />
        </section>
        <section className="flex flex-col md:flex-row md:items-start md:justify-between">
          <div className="">
            <h1 className="font-medium text-3xl text-gray-600 mb-1">
              {record.name}
            </h1>
            <h1 className="mb-4">{record.rating}</h1>
            <p className="text-gray-600 text-base">{record.description}</p>
          </div>
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.100000000000!2d106.8300000!3d-6.2100000!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f3e4f1f1f1f1%3A0x5f5f5f5f5f5f5f5f!2sThe%20Steakhouse!5e0!3m2!1sid!2sid!4v1712500000004!5m2!1sid!2sid"
            width={250}
            height={250}
            frameborder="0"
            className="rounded-md"
          ></iframe>
        </section>
        <section className="space-y-4">
          <h2 className="text-xl text-gray-600">Reviews</h2>
          {record.reviews.map((rev) => (
            <Card>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-4">
                  <Avatar>
                    <AvatarImage src={rev.rev_img} />
                    <AvatarFallback>{rev.rev_name}</AvatarFallback>
                  </Avatar>
                  <h1 className="text-base font-medium text-gray-600">
                    {rev.rev_name}
                  </h1>
                  <h1>{rev.rev_rating}</h1>
                </div>
                <div>
                  <p>{rev.rev_text}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </section>
      </div>
    </section>
  );
};
