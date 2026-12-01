package JAVA.OOPS_CONCEPT.CONSTRUCTOR.Chaining_constructor;

public class Parent {
    Parent() {
        System.out.println("parent constructor");
    }
}

class Child extends Parent {
    Child() {
        super();
        System.out.println("child constructor");

    }
    public static void main(String[] args) {
        Child C1 = new Child();
    }
}
