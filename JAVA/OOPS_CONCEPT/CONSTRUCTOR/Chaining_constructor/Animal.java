package JAVA.OOPS_CONCEPT.CONSTRUCTOR.Chaining_constructor;

public class Animal {
    Animal() {
        System.out.println("parent class Animal");
    }

}

class Child extends Animal {
    Child() {
        this(101);
        System.out.println("default child class ");
    }

    Child(int id) {
        super();
        System.out.println("parmetered child constructor");
        System.out.println("ID:" + id);

    }
    public static void main(String[] args) {
        Child obj = new Child();
    }
}
