package JAVA.OOPS_CONCEPT.CONSTRUCTOR.Chaining_constructor;

public class student {
    student() {
        this(101);
        System.out.println("default constructor");
    }

    student(int id) {
        System.out.println("id is :"+id);
        System.out.println(id);
    }
    public static void main(String[] args) {
        student s1 = new student();
    }
}
