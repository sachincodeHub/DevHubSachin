package JAVA.OOPS_CONCEPT.INHERITANCE;

public class Parent {
    void property() {
        System.out.println("parent property");
    }
}

   class Child extends Parent {
    Child() {
        super();
        System.out.println("child constructor");
    }
    public static void main(String[] args) {
        Child obj = new Child();
        obj.property();
    }
}