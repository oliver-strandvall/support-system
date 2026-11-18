import { db } from "@/db";
import { eq } from "drizzle-orm";
import { categories, tickets, users, comments } from "@/db/schema";
import { Button } from "@/components/ui/button"
import TicketForm from "@/components/TicketForm";
import { TicketStatusSelect } from "@/components/TicketStatusSelect";
import { notFound } from "next/navigation";
import Link from "next/link";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

import { Field, FieldGroup } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { revalidatePath } from "next/cache";

type TicketPageProps = {
  params: Promise<{ id: string }>;
};

export default async function TicketPage({ params }: TicketPageProps) {
  const { id } = await params;
  const ticketId = Number(id);

    function ticketCategory(ticket: any) {
        const categories = ["Hardware", "Software", "Network", "Other"];
        return(categories[ticket.categoryId - 1])
    }

    const ticket = await db.query.tickets.findFirst({
      where: eq(tickets.id, ticketId),
      with: {
        user: true,
      },
    });

    if (!ticket) {
      notFound();
    }

    const allUsers = await db.select().from(users);
    const allCategories = await db.select().from(categories);

    const ticketComments = await db.query.comments.findMany({
      where: eq(comments.ticketId, ticketId),
      orderBy: (comment, { asc }) => [
        asc(comment.createdAt),
        asc(comment.id),
      ],
    });

    async function updateTicketStatus(formData: FormData) {
      "use server";

      const status = formData.get("status");
      if (
        status !== "open" &&
        status !== "in-progress" &&
        status !== "resolved"
      ) {
        return;
      }

      await db
        .update(tickets)
        .set({ status })
        .where(eq(tickets.id, ticketId));

      revalidatePath(`/tickets/${ticketId}`);
    }

    async function postComment(formData: FormData) {
      "use server";

      const content = String(formData.get("comment") ?? "").trim();

      if(!content) {
          return {error: "Missing Content"};
      }
      
      await db.insert(comments).values({
        content,
        ticketId: ticket?.id,
      });

      revalidatePath(`/tickets/${id}`);
      return {};
    }

    return(
      <div className="flex flex-col flex-1 items-center mb-5">
        <div className="flex justify-between flex-row w-full max-w-sm items-center mt-5">
        <Link href="/tickets">
          <Button variant="outline" className="w-full cursor-pointer max-w-25">Back</Button>
        </Link>
        </div>
        <Card className="mx-auto w-full max-w-sm mt-5">
          <CardHeader>
            <div className="flex flex-wrap justify-between">
              <h1 className="font-bold">{ticket.title}</h1>
              {ticket.status === "open" && (
                  <div className="bg-green-950 p-2 rounded-xl">
                      <p>Open</p>
                  </div>
              )}
              {ticket.status === "in-progress" && (
                  <div className="bg-blue-950 p-2 rounded-xl">
                      <p>In Progress</p>
                  </div>
              )}
              {ticket.status === "resolved" && (
                  <div className="bg-gray-950 p-2 rounded-xl">
                      <p>Resolved</p>
                  </div>
              )}
            </div>
            </CardHeader>
            <CardDescription className="ml-4 mb-4">
              <p>{ticket.description}</p>
            </CardDescription>
            <CardContent>
              <Label className="font-bold">Ticket Details:</Label>
              <hr className="mt-1 mb-1"></hr>
              <div className="flex flex-col gap-2 mt-1">
                  <p>{`Timestamp: ${new Intl.DateTimeFormat("en-FI", {
                          dateStyle: "long",
                          timeStyle: "short",
                          timeZone: "Europe/Helsinki",
                      }).format(ticket.createdAt)}`}
                  </p>
                  <p>{`Category: ${ticketCategory(ticket)}`}</p>
              </div>
            </CardContent>
            <CardContent>
              <Label className="font-bold">User Details:</Label>
              <hr className="mt-1 mb-1"></hr>
              <div className="flex flex-col gap-2 mt-1">
                  <p>{`Username: ${ticket.user.name}`}</p>
                  <p>{`Email: ${ticket.user.email}`}</p>
              </div>
            </CardContent>
        </Card>
        <Card className="mx-auto w-full max-w-sm mt-5">
          <CardContent className="w-full flex justify-between">
            <Field>
              <Label className="font-bold">Ticket Status:</Label>
              <form action={updateTicketStatus}>
                <div className="flex justify-between mt-4 gap-5">
                  <TicketStatusSelect status={ticket.status} />
                  <Button type="submit" variant="default" className="w-full cursor-pointer max-w-25">Update</Button>
                </div>
              </form>
          </Field>
          </CardContent>
        </Card>
        <Card className="mx-auto w-full max-w-sm mt-5">
          <CardContent className="w-full flex justify-between">
            <Field>
                <Label className="font-bold">Comments:</Label>
                <form action={postComment}>
                  <div className="flex justify-between mt-4 gap-5">
                    <Input placeholder="Write something..." id="comment" name="comment" />
                    <Button type="submit" variant="default" className="w-full cursor-pointer max-w-25">Post</Button>
                  </div>
                </form>
            </Field>
            </CardContent>
              <div className="m-5 flex flex-col gap-5">
                {ticketComments.length === 0 ? (
                  <p>No comments yet.</p>
                ) : (
                  ticketComments.map((comment) => (
                    <div key={comment.id}>
                      <p>
                        {new Intl.DateTimeFormat("en-FI", {
                          dateStyle: "long",
                          timeStyle: "short",
                          timeZone: "Europe/Helsinki",
                        }).format(comment.createdAt)}
                      </p>
                      <p>{comment.content}</p>
                    </div>
                  ))
                )}
              </div>
        </Card>
      </div>
    )
}