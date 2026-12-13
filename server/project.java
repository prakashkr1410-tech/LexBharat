class Hotel {
    ArrayList<Room> rooms = new ArrayList<>();
    private final String ROOM_FILE = "rooms.txt";

    public Hotel() {
        loadRooms();
    }

    private void loadRooms() {
        try {
            File file = new File(ROOM_FILE);

            if (!file.exists()) {
                rooms.add(new Room(101, "Standard", 1000));
                rooms.add(new Room(102, "Deluxe", 2000));
                rooms.add(new Room(103, "Suite", 3500));
                saveRooms();
                return;
            }

            BufferedReader br = new BufferedReader(new FileReader(file));
            String line;

            while ((line = br.readLine()) != null) {
                String[] data = line.split(",");

                Room room = new Room(
                        Integer.parseInt(data[0]),
                        data[1],
                        Double.parseDouble(data[2])
                );

                room.available = Boolean.parseBoolean(data[3]);
                rooms.add(room);
            }

            br.close();

        } catch (Exception e) {
            System.out.println("Error loading rooms.");
        }
    }

    private void saveRooms() {
        try {
            BufferedWriter bw = new BufferedWriter(
                    new FileWriter(ROOM_FILE));

            for (Room room : rooms) {
                bw.write(room.roomNo + "," +
                         room.category + "," +
                         room.price + "," +
                         room.available);
                bw.newLine();
            }

            bw.close();

        } catch (Exception e) {
            System.out.println("Error saving rooms.");
        }
    }

    public void searchRooms() {
        System.out.println("\nAvailable Rooms:");

        for (Room r : rooms) {
            if (r.available) {
                System.out.println("Room No: " + r.roomNo
                        + " | Category: " + r.category
                        + " | Price: Rs." + r.price);
            }
        }
    }

    public void bookRoom(Scanner sc) {
        searchRooms();

        System.out.print("\nEnter Room Number: ");
        int roomNo = sc.nextInt();

        for (Room r : rooms) {
            if (r.roomNo == roomNo && r.available) {

                System.out.print("Enter Booking ID: ");
                int bookingId = sc.nextInt();
                sc.nextLine();

                System.out.print("Enter Customer Name: ");
                String name = sc.nextLine();

                System.out.println("\nPayment Simulation");
                System.out.println("Amount to Pay: Rs." + r.price);
                System.out.println("Payment Successful!");

                Reservation reservation =
                        new Reservation(
                                bookingId,
                                name,
                                r.roomNo,
                                r.category,
                                r.price
                        );

                reservation.saveToFile();

                r.available = false;
                saveRooms();

                System.out.println("Room Booked Successfully!");
                return;
            }
        }

        System.out.println("Room Not Available!");
    }

    public void cancelReservation(Scanner sc) {

        System.out.print("Enter Room Number to Cancel: ");
        int roomNo = sc.nextInt();

        for (Room r : rooms) {
            if (r.roomNo == roomNo) {

                r.available = true;
                saveRooms();

                System.out.println(
                        "Reservation Cancelled Successfully!");
                return;
            }
        }

        System.out.println("Invalid Room Number!");
    }

    public void viewBookings() {
        try {
            BufferedReader br =
                    new BufferedReader(
                            new FileReader("bookings.txt"));

            String line;

            while ((line = br.readLine()) != null) {

                String[] data = line.split(",");

                System.out.println("------------------");
                System.out.println("Booking ID : " + data[0]);
                System.out.println("Customer   : " + data[1]);
                System.out.println("Room No    : " + data[2]);
                System.out.println("Category   : " + data[3]);
                System.out.println("Amount Paid: Rs." + data[4]);
            }

            br.close();

        } catch (Exception e) {
            System.out.println("No bookings found.");
        }
    }
}